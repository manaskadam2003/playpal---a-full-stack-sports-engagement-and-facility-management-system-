import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { Calendar, MapPin, Users, Star, Edit, Trash2 } from 'lucide-react';
import Rating from '../components/shared/Rating';
import { format } from 'date-fns';
import { toast } from 'react-hot-toast';

const EventDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { events, joinEvent, leaveEvent, deleteEvent } = useApp();
  const { user: authUser } = useAuth();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const event = events.find(e => e.id === id);

  if (!event) {
    return (
      <div className="flex items-center justify-center h-64">
        <p>Event not found</p>
      </div>
    );
  }

  const isOrganizer = authUser && event.organizer === authUser.id;
  const isParticipant = authUser && event.participants.includes(authUser.id);
  const canJoin = authUser && !isOrganizer && !isParticipant && event.participants.length < event.maxParticipants;

  const handleJoinEvent = async () => {
    if (!authUser) {
      toast.error('Please log in to join events');
      navigate('/login');
      return;
    }

    try {
      await joinEvent(event.id);
      toast.success('Successfully joined the event!');
    } catch (error) {
      toast.error('Failed to join the event');
    }
  };

  const handleLeaveEvent = async () => {
    try {
      await leaveEvent(event.id);
      toast.success('Successfully left the event');
    } catch (error) {
      toast.error('Failed to leave the event');
    }
  };

  const handleDeleteEvent = async () => {
    if (!window.confirm('Are you sure you want to delete this event?')) {
      return;
    }

    try {
      await deleteEvent(event.id);
      toast.success('Event deleted successfully');
      navigate('/events');
    } catch (error) {
      toast.error('Failed to delete the event');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="relative h-96">
          <img
            src={event.image}
            alt={event.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <h1 className="text-4xl font-bold text-white text-center">{event.name}</h1>
          </div>
        </div>

        <div className="px-4 py-5 sm:px-6">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center space-x-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                  {event.sport}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  {event.skillLevel}
                </span>
              </div>
              <div className="mt-2 flex items-center text-sm text-gray-500">
                <Calendar className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                {format(new Date(event.date), 'MMMM d, yyyy')} at {event.time}
              </div>
              <div className="mt-1 flex items-center text-sm text-gray-500">
                <MapPin className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                {event.location.name} - {event.location.address}
              </div>
              <div className="mt-1 flex items-center text-sm text-gray-500">
                <Users className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                {event.participants.length}/{event.maxParticipants} participants
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {isOrganizer ? (
                <>
                  <button
                    onClick={() => setIsEditModalOpen(true)}
                    className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </button>
                  <button
                    onClick={handleDeleteEvent}
                    className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </button>
                </>
              ) : isParticipant ? (
                <button
                  onClick={handleLeaveEvent}
                  className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                  Leave Event
                </button>
              ) : canJoin ? (
                <button
                  onClick={handleJoinEvent}
                  className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                >
                  Join Event
                </button>
              ) : (
                <span className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white">
                  Event Full
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Description</h3>
              <p className="mt-2 text-sm text-gray-500">{event.description}</p>
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900">Reviews</h3>
              <div className="mt-2 space-y-4">
                {event.reviews.map((review, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center">
                      <Rating value={review.rating} size={16} />
                      <span className="ml-2 text-sm text-gray-500">
                        {new Date(review.date || '').toLocaleDateString()}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails; 