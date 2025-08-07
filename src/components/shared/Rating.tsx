import React from 'react';
import { Star } from 'lucide-react';

interface RatingProps {
  value: number;
  total?: number;
  size?: number;
  interactive?: boolean;
  onChange?: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ 
  value, 
  total = 5, 
  size = 20, 
  interactive = false,
  onChange 
}) => {
  const handleClick = (index: number) => {
    if (interactive && onChange) {
      onChange(index + 1);
    }
  };

  return (
    <div className="flex">
      {[...Array(total)].map((_, index) => {
        const filled = index < Math.floor(value);
        const halfFilled = index === Math.floor(value) && value % 1 !== 0;
        
        return (
          <div 
            key={index}
            onClick={() => handleClick(index)}
            className={interactive ? 'cursor-pointer' : ''}
          >
            {filled ? (
              <Star
                size={size}
                fill="#F97316" 
                color="#F97316"
              />
            ) : halfFilled ? (
              <span className="relative">
                <Star size={size} className="text-gray-300" />
                <span className="absolute inset-0 overflow-hidden" style={{ width: '50%' }}>
                  <Star size={size} fill="#F97316" color="#F97316" />
                </span>
              </span>
            ) : (
              <Star
                size={size}
                className="text-gray-300"
              />
            )}
          </div>
        );
      })}
      {value > 0 && (
        <span className="text-sm font-medium text-gray-600 ml-1">
          {value.toFixed(1)}
        </span>
      )}
    </div>
  );
};

export default Rating;