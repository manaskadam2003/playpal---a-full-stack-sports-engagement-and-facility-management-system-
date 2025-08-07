import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Package, MapPin, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { format } from 'date-fns';

const RentalDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { rentals } = useApp();

  const rental = rentals.find(r => r.id === id);

  if (!rental) {
    return (
      <div className="text-center py-8">
        <h2 className="text-xl font-semibold mb-2">Rental not found</h2>
        <button
          className="btn btn-primary mt-4"
          onClick={() => navigate('/profile')}
        >
          Back to Profile
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        onClick={() => navigate('/profile')}
      >
        <ArrowLeft size={20} className="mr-2" />
        Back to Profile
      </button>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-2xl font-bold mb-2">{rental.gearName || 'Equipment'}</h1>
              <p className="text-gray-600">Equipment Rental</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              rental.status === 'confirmed' 
                ? 'bg-green-100 text-green-800'
                : rental.status === 'cancelled'
                ? 'bg-red-100 text-red-800'
                : rental.status === 'returned'
                ? 'bg-blue-100 text-blue-800'
                : 'bg-yellow-100 text-yellow-800'
            }`}>
              {rental.status.charAt(0).toUpperCase() + rental.status.slice(1)}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-4">
              <div className="flex items-start">
                <Calendar size={20} className="text-gray-500 mr-3 mt-1" />
                <div>
                  <h3 className="font-medium mb-1">Rental Period</h3>
                  <p>
                    {format(new Date(rental.startDate), 'MMMM d, yyyy')} -{' '}
                    {format(new Date(rental.endDate), 'MMMM d, yyyy')}
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Package size={20} className="text-gray-500 mr-3 mt-1" />
                <div>
                  <h3 className="font-medium mb-1">Equipment</h3>
                  <p>{rental.gearName || 'Equipment'}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Quantity: {rental.quantity}
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <MapPin size={20} className="text-gray-500 mr-3 mt-1" />
                <div>
                  <h3 className="font-medium mb-1">Delivery Option</h3>
                  <p>{rental.deliveryOption === 'pickup' ? 'Self Pickup' : 'Delivery'}</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-medium mb-4">Rental Summary</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Equipment Details</h4>
                  <p className="text-gray-600">{rental.gearId}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Price</h4>
                  <p className="text-gray-600">₹{rental.price.toFixed(2)}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Rental ID</h4>
                  <p className="text-gray-600">{rental.id}</p>
                </div>
              </div>
            </div>
          </div>

          {rental.status === 'confirmed' && (
            <div className="mt-6">
              <h3 className="font-medium mb-4">Additional Information</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-600">
                  Please bring a valid ID for pickup. 
                  Equipment must be returned in the same condition as received. 
                  Contact the venue staff if you need to extend your rental period.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RentalDetails; 