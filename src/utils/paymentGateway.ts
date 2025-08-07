// For demo purposes only - in a real application, these would be environment variables
// This is a test key from Razorpay documentation
const RAZORPAY_KEY_ID = 'rzp_test_1DP5mmOlF5G5ag';

// Types for payment options
export interface PaymentOptions {
  amount: number;  // in paisa (100 paisa = ₹1)
  currency?: string;
  name: string;
  description: string;
  orderId?: string;
  image?: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  notes?: Record<string, string>;
  theme?: {
    color?: string;
  };
}

// Load Razorpay script dynamically
const loadRazorpayScript = (): Promise<boolean> => {
  // Check if script already exists to avoid duplicate loading
  if (document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]')) {
    console.log('Razorpay script already loaded');
    return Promise.resolve(true);
  }
  
  return new Promise((resolve) => {
    try {
      console.log('Loading Razorpay script...');
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      script.onload = () => {
        console.log('Razorpay script loaded successfully');
        resolve(true);
      };
      script.onerror = (error) => {
        console.error('Failed to load Razorpay SDK:', error);
        resolve(false);
      };
      document.body.appendChild(script);
    } catch (error) {
      console.error('Error while loading Razorpay script:', error);
      resolve(false);
    }
  });
};

// Initialize payment
export const initiatePayment = async (options: PaymentOptions): Promise<{ success: boolean; data?: any; error?: string }> => {
  try {
    // Load Razorpay script
    console.log('Initiating payment process...');
    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      console.error('Failed to load Razorpay script');
      return { 
        success: false, 
        error: 'Failed to load payment gateway. Please try again later.' 
      };
    }

    console.log('Creating Razorpay instance with options:', options);
    // For demo purposes, we'll create a simulated successful payment
    return new Promise((resolve) => {
      try {
        const rzp = new (window as any).Razorpay({
          key: RAZORPAY_KEY_ID,
          amount: options.amount,
          currency: options.currency || 'INR',
          name: options.name,
          description: options.description,
          image: options.image || 'https://playpal-demo.netlify.app/logo.png',
          order_id: options.orderId,
          handler: function (response: any) {
            // Payment successful
            console.log('Payment successful:', response);
            resolve({
              success: true,
              data: {
                paymentId: response.razorpay_payment_id,
                orderId: options.orderId || 'order_' + Math.random().toString(36).substring(2, 15),
                signature: 'dummy_signature',
                ...response
              }
            });
          },
          prefill: options.prefill || {},
          notes: options.notes || {},
          theme: options.theme || { color: '#3B82F6' },
          modal: {
            ondismiss: function() {
              console.log('Payment modal dismissed by user');
              resolve({ 
                success: false, 
                error: 'Payment cancelled by user' 
              });
            }
          }
        });
        
        console.log('Opening Razorpay payment form...');
        // Open Razorpay payment form
        rzp.open();
      } catch (error) {
        console.error('Error creating Razorpay instance:', error);
        resolve({
          success: false,
          error: 'Failed to create payment instance: ' + (error instanceof Error ? error.message : String(error))
        });
      }
    });
  } catch (error) {
    console.error('Payment initiation error:', error);
    return { 
      success: false, 
      error: 'Failed to initiate payment. Please try again later.' 
    };
  }
};

// Verify payment (dummy implementation)
export const verifyPayment = async (
  paymentId: string,
  orderId: string,
  signature: string
): Promise<{ success: boolean; error?: string }> => {
  // In a real implementation, this would call your backend to verify the payment
  // For demo purposes, we'll simulate a successful verification
  console.log('Verifying payment:', { paymentId, orderId, signature });
  
  // Simulate API call with a short delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true });
    }, 500);
  });
};

// Add type definition for Razorpay
declare global {
  interface Window {
    Razorpay: any;
  }
} 