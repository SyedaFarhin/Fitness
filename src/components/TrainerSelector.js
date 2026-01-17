import React, { useState } from 'react';
import { Star, MapPin, Calendar as CalendarIcon, Award, ChevronDown, ChevronUp } from 'lucide-react';
import { trainers } from '../data/mockData';

const TrainerSelector = ({ selectedService, onTrainerSelect, selectedTrainer }) => {
  const [expandedTrainer, setExpandedTrainer] = useState(null);

  // Filter trainers based on service
  const getFilteredTrainers = () => {
    if (!selectedService) return trainers;
    
    return trainers.filter(trainer => {
      switch (selectedService.id) {
        case 'personal-training':
          return trainer.specialties.includes('Personal Training');
        case 'group-classes':
          return trainer.specialties.includes('Group Classes');
        case 'nutrition-consultation':
          return trainer.specialties.includes('Nutrition');
        case 'physical-therapy':
          return trainer.specialties.includes('Physical Therapy');
        default:
          return true;
      }
    });
  };

  const filteredTrainers = getFilteredTrainers();

  const handleTrainerSelect = (trainer) => {
    onTrainerSelect(trainer);
  };

  const toggleExpanded = (trainerId) => {
    setExpandedTrainer(expandedTrainer === trainerId ? null : trainerId);
  };

  const getAvailabilityStatus = (trainer) => {
    // Mock availability status - in real app, this would come from API
    const availability = {
      'high': { color: 'green', text: 'High Availability', slots: 8 },
      'medium': { color: 'yellow', text: 'Limited Availability', slots: 3 },
      'low': { color: 'red', text: 'Few Slots Left', slots: 1 },
    };
    
    // Random availability for demo - use trainer.id (number) instead of charCodeAt
    const statuses = ['high', 'medium', 'low'];
    const status = statuses[trainer.id % statuses.length];
    return availability[status];
  };

  if (!selectedService) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Select Trainer
        </h3>
        <div className="text-center py-12">
          <Award className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">
            Please select a service first to view available trainers
          </p>
        </div>
      </div>
    );
  }

  if (filteredTrainers.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Select Trainer
        </h3>
        <div className="text-center py-12">
          <Award className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">
            No trainers available for this service at the moment
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Select Trainer
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Choose a trainer for your {selectedService.name} session
        </p>
      </div>

      <div className="space-y-4">
        {filteredTrainers.map((trainer) => {
          const availability = getAvailabilityStatus(trainer);
          const isSelected = selectedTrainer && selectedTrainer.id === trainer.id;
          const isExpanded = expandedTrainer === trainer.id;

          return (
            <div
              key={trainer.id}
              className={`
                border-2 rounded-xl p-4 cursor-pointer transition-all duration-200
                ${isSelected 
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }
              `}
              onClick={() => handleTrainerSelect(trainer)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {trainer.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {trainer.specialties.join(', ')}
                    </p>
                    
                    {/* Rating */}
                    <div className="flex items-center space-x-1 mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(trainer.rating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300 dark:text-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {trainer.rating.toFixed(1)} ({trainer.reviews} reviews)
                      </span>
                    </div>

                    {/* Availability */}
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full bg-${availability.color}-500`}></div>
                      <span className="text-xs text-gray-600 dark:text-gray-400">
                        {availability.text} ({availability.slots} slots today)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Expand/Collapse button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleExpanded(trainer.id);
                  }}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
                >
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  )}
                </button>
              </div>

              {/* Expanded details */}
              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="font-medium text-gray-900 dark:text-white mb-2">
                        About
                      </h5>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {trainer.bio}
                      </p>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-900 dark:text-white mb-2">
                        Expertise
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {trainer.specialties.map((specialty, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="mt-4 flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span>{trainer.location}</span>
                  </div>

                  {/* Experience */}
                  <div className="mt-2 flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                    <CalendarIcon className="w-4 h-4" />
                    <span>{trainer.experience} years experience</span>
                  </div>

                  {/* Session types */}
                  <div className="mt-4">
                    <h5 className="font-medium text-gray-900 dark:text-white mb-2">
                      Session Types
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded">
                        <span className="text-sm text-gray-700 dark:text-gray-300">1-on-1 Session</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          ${trainer.hourlyRate}/hr
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded">
                        <span className="text-sm text-gray-700 dark:text-gray-300">Group Session</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          ${Math.floor(trainer.hourlyRate * 0.6)}/hr
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Selection indicator */}
      {selectedTrainer && (
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img
                src={selectedTrainer.image}
                alt={selectedTrainer.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                  Selected Trainer
                </p>
                <p className="text-lg font-semibold text-blue-900 dark:text-blue-100">
                  {selectedTrainer.name}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-blue-700 dark:text-blue-300">
                Hourly Rate
              </p>
              <p className="text-lg font-bold text-blue-900 dark:text-blue-100">
                ${selectedTrainer.hourlyRate}/hr
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrainerSelector;
