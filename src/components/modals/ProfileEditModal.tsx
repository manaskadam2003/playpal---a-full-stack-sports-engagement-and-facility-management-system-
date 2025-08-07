import React, { useState } from 'react';
import { Upload, X } from 'lucide-react';
import Modal from '../shared/Modal';
import { User } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';

interface ProfileEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  initialData: {
    name: string;
    email: string;
    bio: string;
    skillLevel: string;
    favoriteSports: string[];
    location: string;
  };
}

const ProfileEditModal: React.FC<ProfileEditModalProps> = ({
  isOpen,
  onClose,
  user,
  initialData
}) => {
  const { updateProfile } = useAuth();
  const [formData, setFormData] = useState(initialData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newSport, setNewSport] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddSport = () => {
    if (newSport && !formData.favoriteSports.includes(newSport)) {
      setFormData(prev => ({
        ...prev,
        favoriteSports: [...prev.favoriteSports, newSport]
      }));
      setNewSport('');
    }
  };

  const handleRemoveSport = (sport: string) => {
    setFormData(prev => ({
      ...prev,
      favoriteSports: prev.favoriteSports.filter(s => s !== sport)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await updateProfile({
        ...user,
        name: formData.name,
        email: formData.email,
        bio: formData.bio,
        skillLevel: formData.skillLevel as "Beginner" | "Intermediate" | "Advanced" | "Professional",
        favoriteSports: formData.favoriteSports,
        location: formData.location
      });
      
      toast.success('Profile updated successfully');
      onClose();
    } catch (error) {
      toast.error('Failed to update profile');
      console.error('Profile update error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Profile"
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          <div className="flex flex-col items-center mb-6">
            <div className="relative w-24 h-24 mb-3">
              <img
                src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}`}
                alt={user.name}
                className="w-full h-full rounded-full object-cover"
              />
              <div className="absolute bottom-0 right-0 bg-primary-600 rounded-full p-1 cursor-pointer">
                <Upload size={14} className="text-white" />
              </div>
            </div>
            <p className="text-xs text-gray-500">Upload a new profile picture</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input"
                required
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input"
                required
              />
            </div>
            
            <div className="md:col-span-2">
              <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-1">
                Bio
              </label>
              <textarea
                id="bio"
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                className="input"
                rows={3}
              />
            </div>
            
            <div>
              <label htmlFor="skillLevel" className="block text-sm font-medium text-gray-700 mb-1">
                Skill Level
              </label>
              <select
                id="skillLevel"
                name="skillLevel"
                value={formData.skillLevel}
                onChange={handleChange}
                className="input"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Professional">Professional</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="input"
                placeholder="City, Country"
              />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Favorite Sports
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {formData.favoriteSports.map(sport => (
                  <span
                    key={sport}
                    className="bg-primary-100 text-primary-800 rounded-full px-3 py-1 text-sm flex items-center"
                  >
                    {sport}
                    <button
                      type="button"
                      onClick={() => handleRemoveSport(sport)}
                      className="ml-1.5 text-primary-600 hover:text-primary-800"
                    >
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex">
                <input
                  type="text"
                  value={newSport}
                  onChange={(e) => setNewSport(e.target.value)}
                  className="input flex-1 mr-2"
                  placeholder="Add a sport"
                />
                <button
                  type="button"
                  onClick={handleAddSport}
                  className="btn btn-outline"
                  disabled={!newSport}
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex justify-end space-x-3 mt-8">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-outline"
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ProfileEditModal; 