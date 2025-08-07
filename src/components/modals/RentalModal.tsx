import React, { useState } from 'react';
import { format, addDays } from 'date-fns';
import { Calendar, Truck, Package, CreditCard, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Modal from '../shared/Modal';
import { Gear } from '../../types';
import { useApp } from '../../context/AppContext';
import { rentalsAPI } from '../../services/api';
import { toast } from 'react-hot-toast';
import DirectPayment from '../shared/DirectPayment';

interface RentalModalProps {
  isOpen: boolean;
  onClose: () => void;
  gear: Gear;
}

const RentalModal: React.FC<RentalModalProps> = ({ isOpen, onClose, gear }) => {
  const { user, addRental } = useApp();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [startDate, setStartDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [endDate, setEndDate] = useState(format(addDays(new Date(), 3), 'yyyy-MM-dd'));
  const [deliveryOption, setDeliveryOption] = useState<'pickup' | 'delivery'>('pickup');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [rentalComplete, setRentalComplete] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentData, setPaymentData] = useState<any>(null);

  const totalDays = Math.max(
    1,
    Math.ceil(
      (new Date(endDate).getTime() - new Date(startDate).getTime()) / 
      (1000 * 60 * 60 * 24)
    )
  );

  const totalPrice = gear.price * totalDays * quantity;
  const deliveryFee = deliveryOption === 'delivery' ? 5 : 0;
  const finalTotal = totalPrice + deliveryFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Rental form submitted, showing payment modal...');
    setIsSubmitting(true);
    
    // Show payment modal instead of creating rental directly
    setTimeout(() => {
      setShowPaymentModal(true);
      console.log('Payment modal should be visible now, showPaymentModal =', true);
      setIsSubmitting(false);
    }, 100); // Small delay to ensure state updates correctly
  };
  
  const handlePaymentSuccess = async (paymentResult: any) => {
    setPaymentData(paymentResult);
    setIsSubmitting(true);
    
    try {
      // API request
      const rentalData = {
        gearId: gear.id,
        quantity,
        startDate,
        endDate,
        deliveryOption,
        paymentId: paymentResult.razorpay_payment_id,
        paymentMethod: paymentResult.payment_method || 'online'
      };
      
      const response = await rentalsAPI.createRental(rentalData);
      
      // Add to context/state
      addRental({
        id: response.data._id,
        userId: user?.id || '',
        gearId: gear.id,
        gearName: gear.name,
        gearImage: gear.image,
        quantity,
        startDate, 
        endDate,
        deliveryOption,
        price: totalPrice,
        status: paymentResult.payment_method === 'pay_on_delivery' ? 'pending' : 'confirmed',
        paymentId: paymentResult.razorpay_payment_id,
        paymentMethod: paymentResult.payment_method || 'online'
      });
      
      setIsSubmitting(false);
      setRentalComplete(true);
      toast.success(paymentResult.payment_method === 'pay_on_delivery' 
        ? 'Equipment rental created! Payment due on delivery.' 
        : 'Equipment rental confirmed!');
    } catch (error: any) {
      console.error('Rental error:', error);
      toast.error(error.response?.data?.message || 'Failed to rent equipment');
      setIsSubmitting(false);
    }
  };
  
  const handlePaymentFailure = (errorMsg: string) => {
    toast.error(errorMsg || 'Payment failed. Please try again.');
    setIsSubmitting(false);
  };

  const resetForm = () => {
    setQuantity(1);
    setStartDate(format(new Date(), 'yyyy-MM-dd'));
    setEndDate(format(addDays(new Date(), 1), 'yyyy-MM-dd'));
    setDeliveryOption('pickup');
    setRentalComplete(false);
    setShowPaymentModal(false);
    setPaymentData(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={handleClose}
        title="Rent Equipment"
        maxWidth="max-w-lg"
      >
      {!rentalComplete ? (
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <img 
              src={gear.image} 
              alt={gear.name} 
              className="w-full h-48 object-cover rounded-lg mb-3"
            />
            <h3 className="text-xl font-semibold mb-1">{gear.name}</h3>
            <p className="text-gray-600">{gear.description}</p>
          </div>
          
          <div className="space-y-4 mb-6">
            <div>
              <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
                Quantity
              </label>
              <input
                type="number"
                id="quantity"
                className="input"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))}
                min="1"
                required
              />
            </div>
            
            <div>
              <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <div className="relative">
                <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="date"
                  id="startDate"
                  className="input pl-10"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                  min={format(new Date(), 'yyyy-MM-dd')}
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <div className="relative">
                <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="date"
                  id="endDate"
                  className="input pl-10"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                  min={startDate}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Delivery Option
              </label>
              <div className="space-y-2">
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="pickup"
                    name="deliveryOption"
                    value="pickup"
                    checked={deliveryOption === 'pickup'}
                    onChange={() => setDeliveryOption('pickup')}
                    className="mr-2"
                  />
                  <label htmlFor="pickup" className="flex items-center">
                    <Package size={18} className="mr-1 text-gray-600" />
                    <span>Self Pickup (Free)</span>
                  </label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="delivery"
                    name="deliveryOption"
                    value="delivery"
                    checked={deliveryOption === 'delivery'}
                    onChange={() => setDeliveryOption('delivery')}
                    className="mr-2"
                  />
                  <label htmlFor="delivery" className="flex items-center">
                    <Truck size={18} className="mr-1 text-gray-600" />
                    <span>Delivery (+₹5.00)</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <div className="space-y-2 mb-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Daily Rate</span>
                <span>₹{gear.price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Days</span>
                <span>{totalDays}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Quantity</span>
                <span>{quantity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>₹{totalPrice.toFixed(2)}</span>
              </div>
              {deliveryOption === 'delivery' && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery Fee</span>
                  <span>₹{deliveryFee.toFixed(2)}</span>
                </div>
              )}
            </div>
            <div className="border-t border-gray-200 pt-2">
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>₹{finalTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <DirectPayment
              amount={finalTotal}
              itemName={`${gear.name} Rental (${totalDays} days)`}
              buttonText={isSubmitting ? 'Processing...' : 'Pay & Confirm Rental'}
              buttonClassName="btn btn-primary"
              onSuccess={(response) => {
                console.log('Payment successful, creating rental...');
                handlePaymentSuccess({ 
                  razorpay_payment_id: response.razorpay_payment_id,
                  orderId: 'order_' + Math.random().toString(36).substring(2, 15),
                  signature: 'dummy_signature',
                  payment_method: response.payment_method
                });
              }}
              onFailure={(error) => {
                handlePaymentFailure(error);
              }}
            />
          </div>
        </form>
      ) : (
        <div className="text-center py-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check size={36} className="text-green-600" />
          </div>
          <h3 className="text-2xl font-semibold mb-2 text-gray-800">Rental Confirmed!</h3>
          
          {/* Receipt-style confirmation */}
          <div className="mt-6 bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
            {/* Receipt header */}
            <div className="bg-gray-50 border-b border-gray-200 p-4">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-lg text-gray-800">PlayPal Receipt</h4>
                  <p className="text-gray-500 text-sm">Rental confirmation #{(Math.random().toString(36).substring(2, 8)).toUpperCase()}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Date Issued</p>
                  <p className="font-medium">{format(new Date(), 'MMM dd, yyyy')}</p>
                </div>
              </div>
            </div>
            
            {/* Gear details section */}
            <div className="p-4 md:p-6 space-y-4">
              <div className="flex flex-col md:flex-row gap-4 border-b border-gray-100 pb-4">
                <div className="md:w-1/4">
                  <img 
                    src={gear.image} 
                    alt={gear.name} 
                    className="w-full h-20 md:h-24 object-cover rounded-lg" 
                  />
                </div>
                <div className="md:w-3/4">
                  <h5 className="font-semibold text-lg">{gear.name}</h5>
                  <p className="text-gray-600 text-sm mb-1">{gear.sport} Equipment</p>
                  <div className="flex gap-3 text-sm flex-wrap">
                    <span className="flex items-center text-primary-600">
                      <Calendar size={14} className="mr-1" /> 
                      {format(new Date(startDate), 'MMM d')} - {format(new Date(endDate), 'MMM d, yyyy')}
                    </span>
                    <span className="flex items-center text-gray-600">
                      <Package size={14} className="mr-1" /> 
                      Quantity: {quantity}
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Rental details section */}
              <div className="border-b border-gray-100 pb-4">
                <h5 className="font-medium mb-3 text-gray-700">Rental Details</h5>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-gray-500">Rental Period</p>
                    <p className="font-medium">{totalDays} days</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Delivery Option</p>
                    <div className="font-medium flex items-center">
                      {deliveryOption === 'pickup' ? (
                        <>
                          <Package size={14} className="mr-1" />
                          Self Pickup
                        </>
                      ) : (
                        <>
                          <Truck size={14} className="mr-1" />
                          Delivery
                        </>
                      )}
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-500">Rental ID</p>
                    <p className="font-medium">{paymentData?.orderId || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Status</p>
                    <p className="font-medium text-green-600">
                      {paymentData?.payment_method === 'pay_on_delivery' ? 'Reserved' : 'Confirmed'}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Payment details section */}
              <div className="border-b border-gray-100 pb-4">
                <h5 className="font-medium mb-3 text-gray-700">Payment Information</h5>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Payment Method</span>
                    <span className="font-medium">
                      {paymentData?.payment_method === 'pay_on_delivery' 
                        ? 'Pay on Delivery' 
                        : 'Online Payment'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Payment ID</span>
                    <span className="font-medium">{paymentData?.paymentId || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Daily Rate</span>
                    <span>₹{gear.price.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Rental Period</span>
                    <span>{totalDays} days × {quantity} {quantity > 1 ? 'items' : 'item'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Subtotal</span>
                    <span>₹{totalPrice.toFixed(2)}</span>
                  </div>
                  {deliveryOption === 'delivery' && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">Delivery Fee</span>
                      <span>₹{deliveryFee.toFixed(2)}</span>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Total section */}
              <div className="pt-2">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary-600">₹{finalTotal.toFixed(2)}</span>
                </div>
                
                {paymentData?.payment_method === 'pay_on_delivery' && (
                  <div className="mt-3 bg-amber-50 p-3 rounded-lg border border-amber-100 text-sm">
                    <div className="flex items-start gap-2">
                      <span className="text-amber-600 mt-0.5">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <div>
                        <p className="font-semibold text-amber-800">Pay on Delivery</p>
                        <p className="text-amber-700">Please pay ₹{finalTotal.toFixed(2)} when you receive your equipment.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Delivery instructions */}
              <div className="mt-4 bg-blue-50 p-4 rounded-lg border border-blue-100 text-sm">
                <h5 className="font-medium text-blue-800 mb-2">
                  {deliveryOption === 'pickup' ? 'Pickup Instructions' : 'Delivery Information'}
                </h5>
                {deliveryOption === 'pickup' ? (
                  <p className="text-blue-700">
                    Please visit our store at Deccan Gymkhana, Pune 411004 during business hours (9 AM - 6 PM) 
                    to collect your equipment. Bring a valid ID and your rental confirmation.
                  </p>
                ) : (
                  <p className="text-blue-700">
                    Your equipment will be delivered to your registered address within 24 hours. 
                    Our delivery team will contact you before arrival.
                  </p>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex flex-col space-y-3 mt-6">
            <button
              className="btn btn-primary"
              onClick={() => {
                navigate('/profile');
                handleClose();
              }}
            >
              View My Rentals
            </button>
            <button
              className="btn btn-outline"
              onClick={handleClose}
            >
              Close
            </button>
          </div>
        </div>
      )}
      </Modal>
    </>
  );
};

export default RentalModal;