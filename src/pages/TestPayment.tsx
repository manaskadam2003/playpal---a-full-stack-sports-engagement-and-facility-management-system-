import React, { useState } from 'react';
import PaymentModal from '../components/modals/PaymentModal';

const TestPayment: React.FC = () => {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentResult, setPaymentResult] = useState<any>(null);

  const handlePaymentSuccess = (result: any) => {
    console.log('Payment success!', result);
    setPaymentResult(result);
    setShowPaymentModal(false);
  };

  const handlePaymentFailure = (error: string) => {
    console.error('Payment failed:', error);
    alert('Payment failed: ' + error);
    setShowPaymentModal(false);
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Payment Test Page</h1>
      
      <div className="mb-8">
        <p className="mb-4">
          This page allows you to test the payment modal directly without going through the booking/rental flow.
        </p>
        
        <button 
          className="btn btn-primary"
          onClick={() => setShowPaymentModal(true)}
        >
          Open Payment Modal
        </button>
      </div>
      
      {paymentResult && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8">
          <h2 className="text-xl font-semibold mb-2 text-green-800">Payment Successful</h2>
          <pre className="bg-white p-4 rounded border text-sm overflow-auto">
            {JSON.stringify(paymentResult, null, 2)}
          </pre>
        </div>
      )}
      
      <div className="bg-gray-50 rounded-lg p-4 border">
        <h2 className="text-xl font-semibold mb-2">Test Credentials</h2>
        <ul className="list-disc list-inside space-y-1">
          <li>Card Number: 4111 1111 1111 1111</li>
          <li>Expiry Date: Any future date (MM/YY)</li>
          <li>CVV: Any 3 digits</li>
          <li>Name: Any name</li>
        </ul>
      </div>
      
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        amount={999.99}
        itemName="Test Product"
        onPaymentSuccess={handlePaymentSuccess}
        onPaymentFailure={handlePaymentFailure}
        userDetails={{
          name: "Test User",
          email: "test@example.com",
          phone: "9876543210"
        }}
      />
    </div>
  );
};

export default TestPayment; 