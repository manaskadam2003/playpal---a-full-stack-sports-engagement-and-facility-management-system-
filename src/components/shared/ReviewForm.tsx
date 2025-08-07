import React, { useState } from 'react';
import Rating from './Rating';
import { useApp } from '../../context/AppContext';

interface ReviewFormProps {
  targetId: string;
  targetType: 'venue' | 'event';
  onSubmit?: () => void;
}

const ReviewForm: React.FC<ReviewFormProps> = ({ targetId, targetType, onSubmit }) => {
  const { user, addReview } = useApp();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsSubmitting(true);
    
    // Create review
    const review = {
      rating,
      comment,
      userId: user.id,
    };
    
    // Simulate network request
    setTimeout(() => {
      addReview(targetType, targetId, review);
      setIsSubmitting(false);
      setSubmitted(true);
      setComment('');
      setRating(5);
      
      if (onSubmit) {
        onSubmit();
      }
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 text-green-800 p-4 rounded-lg animate-fade-in">
        Thank you for your review! Your feedback helps others make informed decisions.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 p-4 rounded-lg">
      <h4 className="font-medium mb-3">Leave a Review</h4>
      
      <div className="mb-4">
        <label className="block text-sm text-gray-700 mb-1">
          Rating
        </label>
        <Rating 
          value={rating} 
          interactive={true} 
          onChange={setRating} 
        />
      </div>
      
      <div className="mb-4">
        <label htmlFor="comment" className="block text-sm text-gray-700 mb-1">
          Comment
        </label>
        <textarea
          id="comment"
          className="input"
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience..."
          required
        />
      </div>
      
      <button
        type="submit"
        className="btn btn-primary"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Submitting...' : 'Submit Review'}
      </button>
    </form>
  );
};

export default ReviewForm;