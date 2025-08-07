import React from 'react';
import { useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const EventDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { events } = useApp();

  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800">Event not found</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <img
          src={event.image}
          alt={event.name}
          className="w-full h-64 object-cover"
        />
        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{event.name}</h1>
          <div className="flex items-center mb-4">
            <span className="text-yellow-400 mr-2">★</span>
            <span className="text-gray-600">
              {event.rating} ({event.reviews.length} reviews)
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Details</h2>
              <p className="text-gray-600">Date: {event.date}</p>
              <p className="text-gray-600">Time: {event.time}</p>
              <p className="text-gray-600">Location: {event.location}</p>
              <p className="text-gray-600">
                Participants: {event.participants.length}/{event.maxParticipants}
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Sport Type</h2>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                {event.sport}
              </span>
            </div>
          </div>
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Description</h2>
            <p className="text-gray-600">{event.description}</p>
          </div>
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Organizer</h2>
            <p className="text-gray-600">{event.organizer}</p>
          </div>
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Reviews</h2>
            <div className="space-y-4">
              {event.reviews.map((review, index) => (
                <div key={index} className="border-b pb-4">
                  <div className="flex items-center mb-2">
                    <span className="text-yellow-400 mr-2">★</span>
                    <span className="text-gray-600">{review.rating}/5</span>
                  </div>
                  <p className="text-gray-600">{review.comment}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    By {review.user} on {review.date}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6">
            <button className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600">
              Join Event
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails; 