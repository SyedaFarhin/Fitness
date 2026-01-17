import React from 'react';
import { Clock, Users, Check } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

const TimeSlotSelector = ({ selectedDate, selectedTrainer, onTimeSlotSelect, selectedTimeSlot }) => {
  const { isTimeSlotBooked } = useBooking();

  // Generate time slots for the day
  const generateTimeSlots = () => {
    const slots = [];
    const startHour = 6; // 6 AM
    const endHour = 21; // 9 PM
    const slotDuration = 60; // 60 minutes

    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += slotDuration) {
        const startTime = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const endHourValue = minute + slotDuration >= 60 ? hour + 1 : hour;
        const endMinuteValue = minute + slotDuration >= 60 ? 0 : minute + slotDuration;
        const endTime = `${endHourValue.toString().padStart(2, '0')}:${endMinuteValue.toString().padStart(2, '0')}`;
        
        slots.push({
          id: `${startTime}-${endTime}`,
          startTime,
          endTime,
          display: `${startTime} - ${endTime}`,
        });
      }
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  const isSlotAvailable = (slot) => {
    if (!selectedDate || !selectedTrainer) return false;
    return !isTimeSlotBooked(selectedDate, slot, selectedTrainer.id);
  };

  const isSlotSelected = (slot) => {
    return selectedTimeSlot && selectedTimeSlot.id === slot.id;
  };

  const handleSlotClick = (slot) => {
    if (isSlotAvailable(slot)) {
      onTimeSlotSelect(slot);
    }
  };

  const getSlotStatus = (slot) => {
    if (!selectedDate || !selectedTrainer) return 'disabled';
    if (isSlotSelected(slot)) return 'selected';
    if (isSlotAvailable(slot)) return 'available';
    return 'booked';
  };

  const getSlotStyles = (status) => {
    switch (status) {
      case 'selected':
        return 'bg-blue-600 text-white border-blue-600 shadow-lg';
      case 'available':
        return 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 hover:border-blue-500 hover:shadow-md cursor-pointer';
      case 'booked':
        return 'bg-gray-100 dark:bg-gray-700 text-gray-400 border-gray-200 dark:border-gray-600 cursor-not-allowed';
      case 'disabled':
        return 'bg-gray-50 dark:bg-gray-800 text-gray-300 border-gray-200 dark:border-gray-700 cursor-not-allowed';
      default:
        return 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600';
    }
  };

  const getSlotIcon = (status) => {
    switch (status) {
      case 'selected':
        return <Check className="w-4 h-4" />;
      case 'booked':
        return <Users className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  if (!selectedDate) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Select Time Slot
        </h3>
        <div className="text-center py-12">
          <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">
            Please select a date first to view available time slots
          </p>
        </div>
      </div>
    );
  }

  if (!selectedTrainer) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Select Time Slot
        </h3>
        <div className="text-center py-12">
          <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">
            Please select a trainer first to view available time slots
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Select Time Slot
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Available time slots for {selectedTrainer.name} on {selectedDate}
        </p>
      </div>

      {/* Time slots grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {timeSlots.map((slot) => {
          const status = getSlotStatus(slot);
          const styles = getSlotStyles(status);
          const icon = getSlotIcon(status);

          return (
            <button
              key={slot.id}
              onClick={() => handleSlotClick(slot)}
              disabled={status === 'booked' || status === 'disabled'}
              className={`
                relative flex items-center justify-center space-x-2 px-3 py-2 rounded-lg border-2
                transition-all duration-200 text-sm font-medium
                ${styles}
              `}
              aria-label={`Select time slot ${slot.display}`}
              aria-disabled={status === 'booked' || status === 'disabled'}
              aria-selected={status === 'selected'}
            >
              {icon}
              <span>{slot.display}</span>
              
              {/* Status indicator */}
              {status === 'booked' && (
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
              )}
              {status === 'available' && (
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full"></div>
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-gray-600 dark:text-gray-400">Available</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-gray-600 dark:text-gray-400">Booked</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
            <span className="text-gray-600 dark:text-gray-400">Selected</span>
          </div>
        </div>
      </div>

      {/* Selected time slot info */}
      {selectedTimeSlot && (
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                Selected Time Slot
              </p>
              <p className="text-lg font-semibold text-blue-900 dark:text-blue-100">
                {selectedTimeSlot.display}
              </p>
            </div>
            <Check className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
        </div>
      )}
    </div>
  );
};

export default TimeSlotSelector;
