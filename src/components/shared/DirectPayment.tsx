import React, { useState } from 'react';
import { CreditCard, Clock } from 'lucide-react';

interface DirectPaymentProps {
  amount: number;  // in rupees (will be converted to paisa)
  itemName: string;
  onSuccess?: (response: any) => void;
  onFailure?: (error: any) => void;
  buttonText?: string;
  buttonClassName?: string;
  containerClassName?: string;
  showPayOnDelivery?: boolean;
}

const DirectPayment: React.FC<DirectPaymentProps> = ({
  amount,
  itemName,
  onSuccess,
  onFailure,
  buttonText = `Pay ₹${amount}`,
  buttonClassName = "w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all",
  containerClassName = "",
  showPayOnDelivery = true
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  
  const handlePayment = () => {
    console.log('Starting direct payment process...');
    setIsProcessing(true);
    
    // Check if Razorpay is already loaded
    if ((window as any).Razorpay) {
      console.log('Razorpay already loaded, creating payment instance');
      createPayment();
      return;
    }
    
    console.log('Loading Razorpay script...');
    // Load Razorpay script
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => {
      console.log('Razorpay script loaded successfully');
      createPayment();
    };
    script.onerror = (error) => {
      console.error('Failed to load Razorpay script:', error);
      setIsProcessing(false);
      if (onFailure) onFailure('Failed to load payment gateway');
    };
    
    document.body.appendChild(script);
  };
  
  const createPayment = () => {
    try {
      console.log('Creating Razorpay payment with amount:', amount * 100);
      
      const options = {
        key: 'rzp_test_1DP5mmOlF5G5ag',
        amount: amount * 100, // convert to paisa
        name: 'PlayPal Sports',
        description: `Payment for ${itemName}`,
        image: 'https://playpal-demo.netlify.app/logo.png',
        handler: function(response: any) {
          console.log('Payment successful:', response);
          setIsProcessing(false);
          if (onSuccess) onSuccess(response);
          else alert('Payment ID: ' + response.razorpay_payment_id);
        },
        prefill: {
          name: 'Test User',
          email: 'test@example.com',
          contact: '9876543210'
        },
        theme: {
          color: '#3B82F6'
        },
        modal: {
          ondismiss: function() {
            console.log('Payment modal dismissed by user');
            setIsProcessing(false);
            if (onFailure) onFailure('Payment cancelled by user');
          }
        }
      };
      
      const razorpay = new (window as any).Razorpay(options);
      console.log('Opening Razorpay payment form...');
      razorpay.open();
    } catch (error) {
      console.error('Error creating Razorpay instance:', error);
      setIsProcessing(false);
      if (onFailure) onFailure(error);
      else alert('Payment failed: ' + error);
    }
  };
  
  const handlePayOnDelivery = () => {
    console.log('Processing pay on delivery option...');
    setIsProcessing(true);
    
    // Simulate processing delay
    setTimeout(() => {
      setIsProcessing(false);
      // Create a mock payment response with a special ID for pay-on-delivery
      const mockResponse = {
        razorpay_payment_id: `pod_${Date.now()}`,
        payment_method: 'pay_on_delivery'
      };
      
      console.log('Pay on delivery processed:', mockResponse);
      if (onSuccess) onSuccess(mockResponse);
    }, 1000);
  };
  
  return (
    <div className={containerClassName}>
      <div className={showPayOnDelivery ? "space-y-4" : ""}>
        <button 
          onClick={handlePayment}
          className={`${buttonClassName} flex items-center justify-center`}
          type="button"
          disabled={isProcessing}
        >
          {isProcessing ? (
            <svg className="animate-spin h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <CreditCard size={18} className="mr-2" />
          )}
          {isProcessing ? "Processing..." : buttonText}
        </button>
        
        {showPayOnDelivery && (
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-2 bg-white text-gray-500">OR</span>
            </div>
          </div>
        )}
        
        {showPayOnDelivery && (
          <button 
            onClick={handlePayOnDelivery}
            className="w-full py-3 bg-gray-100 text-gray-800 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center"
            type="button"
            disabled={isProcessing}
          >
            {isProcessing ? (
              <svg className="animate-spin h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <Clock size={18} className="mr-2" />
            )}
            {isProcessing ? "Processing..." : "Pay on Delivery"}
          </button>
        )}
      </div>
    </div>
  );
};

export default DirectPayment; 