import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dumbbell, User, Calendar as CalendarIcon, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import Calendar from '../components/Calendar';
import TimeSlotSelector from '../components/TimeSlotSelector';
import TrainerSelector from '../components/TrainerSelector';
import BookingSummary from '../components/BookingSummary';
import Button from '../components/Button';

// Mock services data
const services = [
  {
    id: 'personal-training',
    name: 'Personal Training',
    description: 'One-on-one training sessions tailored to your fitness goals',
    priceMultiplier: 1,
    duration: '60 minutes',
    icon: Dumbbell,
    features: ['Custom workout plan', 'Nutrition guidance', 'Progress tracking', 'Flexible scheduling']
  },
  {
    id: 'group-classes',
    name: 'Group Classes',
    description: 'Energetic group fitness classes with motivating instructors',
    priceMultiplier: 0.6,
    duration: '60 minutes',
    icon: User,
    features: ['Group motivation', 'Varied workouts', 'Social environment', 'Cost-effective']
  },
  {
    id: 'nutrition-consultation',
    name: 'Nutrition Consultation',
    description: 'Expert nutrition advice and meal planning for optimal health',
    priceMultiplier: 1.2,
    duration: '45 minutes',
    icon: CalendarIcon,
    features: ['Personalized meal plans', 'Dietary analysis', 'Supplement guidance', 'Follow-up support']
  },
  {
    id: 'physical-therapy',
    name: 'Physical Therapy',
    description: 'Rehabilitation and injury prevention with certified therapists',
    priceMultiplier: 1.5,
    duration: '60 minutes',
    icon: Clock,
    features: ['Injury rehabilitation', 'Pain management', 'Prevention strategies', 'Recovery plans']
  }
];

const BookingPage = () => {
  const navigate = useNavigate();
  const {
    selectedDate,
    selectedTimeSlot,
    selectedService,
    selectedTrainer,
    setSelectedDate,
    setSelectedTimeSlot,
    setSelectedService,
    setSelectedTrainer,
    clearSelections
  } = useBooking();

  const [currentStep, setCurrentStep] = useState(1);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const steps = [
    { id: 1, name: 'Service', icon: Dumbbell },
    { id: 2, name: 'Trainer', icon: User },
    { id: 3, name: 'Date', icon: CalendarIcon },
    { id: 4, name: 'Time', icon: Clock },
    { id: 5, name: 'Summary', icon: CheckCircle }
  ];

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setCurrentStep(2);
  };

  const handleTrainerSelect = (trainer) => {
    setSelectedTrainer(trainer);
    setCurrentStep(3);
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setCurrentStep(4);
  };

  const handleTimeSlotSelect = (timeSlot) => {
    setSelectedTimeSlot(timeSlot);
    setCurrentStep(5);
  };

  const handleConfirmBooking = () => {
    setBookingConfirmed(true);
    setTimeout(() => {
      navigate('/account?tab=bookings');
    }, 3000);
  };

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => {
      navigate('/cart');
    }, 2000);
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (stepId) => {
    // Allow navigation to completed steps and current step
    if (stepId <= currentStep) {
      setCurrentStep(stepId);
    }
  };

  const isStepCompleted = (stepId) => {
    switch (stepId) {
      case 1:
        return selectedService !== null;
      case 2:
        return selectedTrainer !== null;
      case 3:
        return selectedDate !== null;
      case 4:
        return selectedTimeSlot !== null;
      case 5:
        return selectedService && selectedTrainer && selectedDate && selectedTimeSlot;
      default:
        return false;
    }
  };

  const getStepStatus = (stepId) => {
    if (stepId < currentStep) return 'completed';
    if (stepId === currentStep) return 'active';
    return 'pending';
  };

  if (bookingConfirmed) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Booking Confirmed!
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Your booking has been successfully confirmed. You will receive a confirmation email shortly.
            </p>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6 text-left">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Booking Details</h3>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                <p><strong>Service:</strong> {selectedService.name}</p>
                <p><strong>Trainer:</strong> {selectedTrainer.name}</p>
                <p><strong>Date:</strong> {new Date(selectedDate).toLocaleDateString()}</p>
                <p><strong>Time:</strong> {selectedTimeSlot.display}</p>
              </div>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Redirecting to your account page...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (addedToCart) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <ArrowRight className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Added to Cart!
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Your booking has been added to the cart. You can continue shopping or proceed to checkout.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Redirecting to cart...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Book Your Session
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Schedule your fitness session with our expert trainers
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            <div className="flex items-center space-x-4">
              {steps.map((step, index) => {
                const status = getStepStatus(step.id);
                const isCompleted = isStepCompleted(step.id);
                const Icon = step.icon;

                return (
                  <React.Fragment key={step.id}>
                    <button
                      onClick={() => handleStepClick(step.id)}
                      className={`
                        flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200
                        ${status === 'active'
                          ? 'bg-blue-600 text-white'
                          : status === 'completed'
                          ? 'bg-green-600 text-white hover:bg-green-700'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                        }
                      `}
                      disabled={status === 'pending'}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium hidden sm:inline">
                        {step.name}
                      </span>
                      {isCompleted && (
                        <CheckCircle className="w-4 h-4" />
                      )}
                    </button>
                    
                    {index < steps.length - 1 && (
                      <div className={`
                        w-8 h-0.5
                        ${isStepCompleted(step.id) ? 'bg-green-600' : 'bg-gray-300 dark:bg-gray-600'}
                      `}></div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Step 1: Service Selection */}
            {currentStep === 1 && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                  Select Service
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {services.map((service) => {
                    const Icon = service.icon;
                    const isSelected = selectedService && selectedService.id === service.id;

                    return (
                      <button
                        key={service.id}
                        onClick={() => handleServiceSelect(service)}
                        className={`
                          p-6 rounded-xl border-2 text-left transition-all duration-200
                          ${isSelected
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                          }
                        `}
                      >
                        <div className="flex items-center space-x-3 mb-4">
                          <div className={`
                            p-3 rounded-lg
                            ${isSelected
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                            }
                          `}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white">
                              {service.name}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {service.duration}
                            </p>
                          </div>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                          {service.description}
                        </p>
                        <div className="space-y-2">
                          {service.features.map((feature, index) => (
                            <div key={index} className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Trainer Selection */}
            {currentStep === 2 && (
              <TrainerSelector
                selectedService={selectedService}
                onTrainerSelect={handleTrainerSelect}
                selectedTrainer={selectedTrainer}
              />
            )}

            {/* Step 3: Date Selection */}
            {currentStep === 3 && (
              <Calendar
                onDateSelect={handleDateSelect}
                selectedDate={selectedDate}
                disabledDates={[]} // Add any disabled dates here
              />
            )}

            {/* Step 4: Time Slot Selection */}
            {currentStep === 4 && (
              <TimeSlotSelector
                selectedDate={selectedDate}
                selectedTrainer={selectedTrainer}
                onTimeSlotSelect={handleTimeSlotSelect}
                selectedTimeSlot={selectedTimeSlot}
              />
            )}

            {/* Step 5: Booking Summary */}
            {currentStep === 5 && (
              <BookingSummary
                onConfirm={handleConfirmBooking}
                onAddToCart={handleAddToCart}
                onBack={handleBack}
              />
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Booking Progress
              </h3>
              
              <div className="space-y-4">
                {steps.map((step) => {
                  const isCompleted = isStepCompleted(step.id);
                  const isActive = currentStep === step.id;
                  const Icon = step.icon;

                  return (
                    <div
                      key={step.id}
                      className={`
                        flex items-center space-x-3 p-3 rounded-lg
                        ${isCompleted
                          ? 'bg-green-50 dark:bg-green-900/20'
                          : isActive
                          ? 'bg-blue-50 dark:bg-blue-900/20'
                          : 'bg-gray-50 dark:bg-gray-700/50'
                        }
                      `}
                    >
                      <div className={`
                        p-2 rounded-lg
                        ${isCompleted
                          ? 'bg-green-600 text-white'
                          : isActive
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                        }
                      `}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 dark:text-white">
                          {step.name}
                        </p>
                        {isCompleted && (
                          <p className="text-sm text-green-600 dark:text-green-400">
                            Completed
                          </p>
                        )}
                        {isActive && (
                          <p className="text-sm text-blue-600 dark:text-blue-400">
                            In progress
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Current Selection Summary */}
              {(selectedService || selectedTrainer || selectedDate || selectedTimeSlot) && (
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                    Current Selection
                  </h4>
                  <div className="space-y-2 text-sm">
                    {selectedService && (
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Service</span>
                        <span className="text-gray-900 dark:text-white">{selectedService.name}</span>
                      </div>
                    )}
                    {selectedTrainer && (
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Trainer</span>
                        <span className="text-gray-900 dark:text-white">{selectedTrainer.name}</span>
                      </div>
                    )}
                    {selectedDate && (
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Date</span>
                        <span className="text-gray-900 dark:text-white">
                          {new Date(selectedDate).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                    {selectedTimeSlot && (
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Time</span>
                        <span className="text-gray-900 dark:text-white">{selectedTimeSlot.display}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Navigation */}
              {currentStep > 1 && currentStep < 5 && (
                <div className="mt-6">
                  <Button
                    variant="outline"
                    onClick={handleBack}
                    className="w-full"
                  >
                    Back
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
