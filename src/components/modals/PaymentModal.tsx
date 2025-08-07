import React, { useState, useEffect } from 'react';
import { CreditCard, CheckCircle, AlertCircle } from 'lucide-react';
import Modal from '../shared/Modal';
import { initiatePayment, verifyPayment } from '../../utils/paymentGateway';
import { toast } from 'react-hot-toast';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  itemName: string;
  onPaymentSuccess: (paymentData: any) => void;
  onPaymentFailure?: (error: string) => void;
  userDetails?: {
    name?: string;
    email?: string;
    phone?: string;
  };
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  amount,
  itemName,
  onPaymentSuccess,
  onPaymentFailure,
  userDetails
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Log when the modal should appear/disappear
  useEffect(() => {
    console.log('PaymentModal isOpen changed to:', isOpen);
    console.log('Payment details:', { amount, itemName });
  }, [isOpen, amount, itemName]);

  const handlePayment = async () => {
    setIsProcessing(true);
    setPaymentStatus('processing');

    try {
      // Razorpay expects amount in paisa (100 paisa = ₹1)
      const amountInPaisa = Math.round(amount * 100);
      
      // Generate a dummy order ID
      const dummyOrderId = 'order_' + Math.random().toString(36).substring(2, 15);
      
      // Initiate payment
      const result = await initiatePayment({
        amount: amountInPaisa,
        currency: 'INR',
        name: 'PlayPal Sports',
        description: `Payment for ${itemName}`,
        orderId: dummyOrderId,
        prefill: {
          name: userDetails?.name || '',
          email: userDetails?.email || '',
          contact: userDetails?.phone || ''
        },
        theme: {
          color: '#5046E5' // Primary color
        }
      });

      if (result.success && result.data) {
        // Verify the payment
        const verification = await verifyPayment(
          result.data.paymentId,
          result.data.orderId,
          result.data.signature
        );

        if (verification.success) {
          setPaymentStatus('success');
          toast.success('Payment successful!');
          onPaymentSuccess(result.data);
        } else {
          setPaymentStatus('error');
          setErrorMessage(verification.error || 'Payment verification failed');
          if (onPaymentFailure) {
            onPaymentFailure(verification.error || 'Payment verification failed');
          }
        }
      } else {
        setPaymentStatus('error');
        setErrorMessage(result.error || 'Payment failed');
        if (onPaymentFailure) {
          onPaymentFailure(result.error || 'Payment failed');
        }
      }
    } catch (error: any) {
      setPaymentStatus('error');
      const errorMsg = error.message || 'An unexpected error occurred';
      setErrorMessage(errorMsg);
      if (onPaymentFailure) {
        onPaymentFailure(errorMsg);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClose = () => {
    if (paymentStatus !== 'processing') {
      // Reset state
      setPaymentStatus('idle');
      setErrorMessage('');
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Payment"
      maxWidth="max-w-md"
    >
      <div className="py-4">
        {paymentStatus === 'idle' && (
          <>
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                <CreditCard size={28} className="text-primary-600" />
              </div>
            </div>
            
            <div className="mb-6 text-center">
              <h3 className="text-lg font-semibold mb-1">Complete Your Payment</h3>
              <p className="text-gray-600">
                You'll be redirected to our secure payment gateway to complete your payment.
              </p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>{itemName}</span>
                <span>₹{amount.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 pt-2 flex justify-between font-semibold">
                <span>Total</span>
                <span>₹{amount.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="flex justify-between space-x-3">
              <button 
                className="btn btn-outline flex-1"
                onClick={handleClose}
                disabled={isProcessing}
              >
                Cancel
              </button>
              <button 
                className="btn btn-primary flex-1"
                onClick={handlePayment}
                disabled={isProcessing}
              >
                Pay Now
              </button>
            </div>
            
            <div className="mt-4 text-xs text-gray-500 text-center">
              <p>Secured by Razorpay Payment Solutions</p>
              <p className="mt-1">This is a test payment system. No real payments will be processed.</p>
            </div>
          </>
        )}
        
        {paymentStatus === 'processing' && (
          <div className="text-center py-6">
            <div className="animate-spin rounded-full w-12 h-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold mb-2">Processing Payment</h3>
            <p className="text-gray-600">Please wait while we process your payment...</p>
          </div>
        )}
        
        {paymentStatus === 'success' && (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-green-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Payment Successful!</h3>
            <p className="text-gray-600 mb-6">
              Your payment of ₹{amount.toFixed(2)} for {itemName} has been successfully processed.
            </p>
            <button
              className="btn btn-primary w-full"
              onClick={handleClose}
            >
              Continue
            </button>
          </div>
        )}
        
        {paymentStatus === 'error' && (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle size={32} className="text-red-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Payment Failed</h3>
            <p className="text-gray-600 mb-6">
              {errorMessage || 'There was an issue processing your payment. Please try again.'}
            </p>
            <div className="space-y-2">
              <button
                className="btn btn-primary w-full"
                onClick={() => {
                  setPaymentStatus('idle');
                  setErrorMessage('');
                }}
              >
                Try Again
              </button>
              <button
                className="btn btn-outline w-full"
                onClick={handleClose}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default PaymentModal; 