import React from 'react';
import WellnessAssistantComponent from '../components/WellnessAssistant';

const WellnessAssistant: React.FC = () => {
  return (
    <div className="container mx-auto px-4">
      <h1 className="text-3xl font-bold text-center mb-6">Wellness Assistant</h1>
      <p className="text-center text-gray-600 mb-8">
        Ask questions about health, fitness, nutrition, and wellness to get personalized advice
      </p>
      <WellnessAssistantComponent />
    </div>
  );
};

export default WellnessAssistant; 