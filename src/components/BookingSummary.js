import React from 'react';
import { Clock, Calendar as CalendarIcon, User, DollarSign, Check, AlertCircle } from 'lucide-react';
import Button from './Button';
import { useBooking } from '../context/BookingContext';
import { useCart } from '../context/CartContext';

const BookingSummary = ({ onConfirm, onAddToCart, onBack }) => {
  const { 
    selectedDate, 
    selectedTimeSlot, 
    selectedService, 
    selectedTrainer,
    createBooking 
  } = useBooking();
  const { addItem } = useCart();

  if (!selectedService || !selectedTrainer || !selectedDate || !selectedTimeSlot) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Booking Summary
        </h3>
        <div className="text-center py-12">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">
            Please complete all selections to view booking summary
          </p>
        </div>
      </div>
    );
  }

  // Calculate pricing
  const basePrice = selectedTrainer.hourlyRate;
  const serviceMultiplier = selectedService.priceMultiplier || 1;
  const totalPrice = basePrice * serviceMultiplier;
  const tax = totalPrice * 0.08; // 8% tax
  const totalWithTax = totalPrice + tax;

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleConfirmBooking = () => {
    const bookingData = {
      service: selectedService,
      trainer: selectedTrainer,
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      price: totalPrice,
      tax: tax,
      total: totalWithTax,
    };

    createBooking(bookingData);
    onConfirm();
  };

  const handleAddToCart = () => {
    const cartItem = {
      id: `booking-${Date.now()}`,
      name: `${selectedService.name} with ${selectedTrainer.name}`,
      price: totalWithTax,
      quantity: 1,
      type: 'booking',
      bookingData: {
        service: selectedService,
        trainer: selectedTrainer,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        price: totalPrice,
        tax: tax,
      },
      image: selectedTrainer.image,
    };

    addItem(cartItem);
    onAddToCart();
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Booking Summary
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Review your booking details before confirmation
        </p>
      </div>

      {/* Booking Details */}
      <div className="space-y-4 mb-6">
        {/* Service */}
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
            <User className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-600 dark:text-gray-400">Service</p>
            <p className="font-medium text-gray-900 dark:text-white">
              {selectedService.name}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {selectedService.description}
            </p>
          </div>
        </div>

        {/* Trainer */}
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
            <User className="w-5 h-5 text-green-600 dark:text-green-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-600 dark:text-gray-400">Trainer</p>
            <p className="font-medium text-gray-900 dark:text-white">
              {selectedTrainer.name}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {selectedTrainer.specialties.join(', ')}
            </p>
          </div>
        </div>

        {/* Date */}
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
            <CalendarIcon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-600 dark:text-gray-400">Date</p>
            <p className="font-medium text-gray-900 dark:text-white">
              {formatDate(selectedDate)}
            </p>
          </div>
        </div>

        {/* Time */}
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
            <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-600 dark:text-gray-400">Time</p>
            <p className="font-medium text-gray-900 dark:text-white">
              {selectedTimeSlot.display}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              1 hour session
            </p>
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mb-6">
        <h4 className="font-medium text-gray-900 dark:text-white mb-3">Pricing</h4>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Base Price</span>
            <span className="text-gray-900 dark:text-white">${basePrice.toFixed(2)}</span>
          </div>
          {serviceMultiplier !== 1 && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Service Multiplier</span>
              <span className="text-gray-900 dark:text-white">×{serviceMultiplier}</span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
            <span className="text-gray-900 dark:text-white">${totalPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Tax (8%)</span>
            <span className="text-gray-900 dark:text-white">${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-semibold text-gray-900 dark:text-white pt-2 border-t border-gray-200 dark:border-gray-700">
            <span>Total</span>
            <span>${totalWithTax.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Important Notes */}
      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-6">
        <div className="flex items-start space-x-2">
          <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-yellow-800 dark:text-yellow-200">
            <p className="font-medium mb-1">Important Information</p>
            <ul className="list-disc list-inside space-y-1 text-yellow-700 dark:text-yellow-300">
              <li>Please arrive 10 minutes early for your session</li>
              <li>Cancellation must be made at least 24 hours in advance</li>
              <li>Late cancellations may be subject to a fee</li>
              <li>Payment is required at the time of booking</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Button
            variant="primary"
            onClick={handleConfirmBooking}
            className="flex items-center justify-center space-x-2"
          >
            <Check className="w-4 h-4" />
            <span>Confirm & Pay</span>
          </Button>
          <Button
            variant="outline"
            onClick={handleAddToCart}
            className="flex items-center justify-center space-x-2"
          >
            <DollarSign className="w-4 h-4" />
            <span>Add to Cart</span>
          </Button>
        </div>
        <Button
          variant="ghost"
          onClick={onBack}
          className="w-full"
        >
          Back to Selection
        </Button>
      </div>
    </div>
  );
};

export default BookingSummary;
