import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Booking action types
const BOOKING_ACTIONS = {
  SET_SELECTED_DATE: 'SET_SELECTED_DATE',
  SET_SELECTED_TIME_SLOT: 'SET_SELECTED_TIME_SLOT',
  SET_SELECTED_SERVICE: 'SET_SELECTED_SERVICE',
  SET_SELECTED_TRAINER: 'SET_SELECTED_TRAINER',
  ADD_BOOKING: 'ADD_BOOKING',
  CANCEL_BOOKING: 'CANCEL_BOOKING',
  UPDATE_BOOKING_STATUS: 'UPDATE_BOOKING_STATUS',
  CLEAR_SELECTIONS: 'CLEAR_SELECTIONS',
  LOAD_BOOKINGS: 'LOAD_BOOKINGS',
};

// Initial state
const initialState = {
  selectedDate: null,
  selectedTimeSlot: null,
  selectedService: null,
  selectedTrainer: null,
  bookings: [],
  loading: false,
  error: null,
};

// Reducer function
const bookingReducer = (state, action) => {
  switch (action.type) {
    case BOOKING_ACTIONS.SET_SELECTED_DATE:
      return {
        ...state,
        selectedDate: action.payload,
        selectedTimeSlot: null, // Reset time slot when date changes
      };

    case BOOKING_ACTIONS.SET_SELECTED_TIME_SLOT:
      return {
        ...state,
        selectedTimeSlot: action.payload,
      };

    case BOOKING_ACTIONS.SET_SELECTED_SERVICE:
      return {
        ...state,
        selectedService: action.payload,
        selectedTrainer: null, // Reset trainer when service changes
      };

    case BOOKING_ACTIONS.SET_SELECTED_TRAINER:
      return {
        ...state,
        selectedTrainer: action.payload,
      };

    case BOOKING_ACTIONS.ADD_BOOKING:
      const newBooking = {
        id: `BK${Date.now()}`,
        ...action.payload,
        createdAt: new Date().toISOString(),
        status: 'confirmed',
      };
      return {
        ...state,
        bookings: [...state.bookings, newBooking],
        selectedDate: null,
        selectedTimeSlot: null,
        selectedService: null,
        selectedTrainer: null,
      };

    case BOOKING_ACTIONS.CANCEL_BOOKING:
      return {
        ...state,
        bookings: state.bookings.map(booking =>
          booking.id === action.payload
            ? { ...booking, status: 'cancelled' }
            : booking
        ),
      };

    case BOOKING_ACTIONS.UPDATE_BOOKING_STATUS:
      return {
        ...state,
        bookings: state.bookings.map(booking =>
          booking.id === action.payload.bookingId
            ? { ...booking, status: action.payload.status }
            : booking
        ),
      };

    case BOOKING_ACTIONS.CLEAR_SELECTIONS:
      return {
        ...state,
        selectedDate: null,
        selectedTimeSlot: null,
        selectedService: null,
        selectedTrainer: null,
      };

    case BOOKING_ACTIONS.LOAD_BOOKINGS:
      return {
        ...state,
        bookings: action.payload,
      };

    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload,
      };

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
      };

    default:
      return state;
  }
};

// Create context
const BookingContext = createContext();

// Provider component
export const BookingProvider = ({ children }) => {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  // Load bookings from localStorage on mount
  useEffect(() => {
    const storedBookings = localStorage.getItem('userBookings');
    if (storedBookings) {
      try {
        const bookings = JSON.parse(storedBookings);
        dispatch({ type: BOOKING_ACTIONS.LOAD_BOOKINGS, payload: bookings });
      } catch (error) {
        console.error('Error loading bookings:', error);
      }
    }
  }, []);

  // Save bookings to localStorage whenever they change
  useEffect(() => {
    if (state.bookings.length > 0) {
      localStorage.setItem('userBookings', JSON.stringify(state.bookings));
    }
  }, [state.bookings]);

  // Action creators
  const setSelectedDate = (date) => {
    dispatch({ type: BOOKING_ACTIONS.SET_SELECTED_DATE, payload: date });
  };

  const setSelectedTimeSlot = (timeSlot) => {
    dispatch({ type: BOOKING_ACTIONS.SET_SELECTED_TIME_SLOT, payload: timeSlot });
  };

  const setSelectedService = (service) => {
    dispatch({ type: BOOKING_ACTIONS.SET_SELECTED_SERVICE, payload: service });
  };

  const setSelectedTrainer = (trainer) => {
    dispatch({ type: BOOKING_ACTIONS.SET_SELECTED_TRAINER, payload: trainer });
  };

  const createBooking = (bookingData) => {
    dispatch({ type: BOOKING_ACTIONS.ADD_BOOKING, payload: bookingData });
  };

  const cancelBooking = (bookingId) => {
    dispatch({ type: BOOKING_ACTIONS.CANCEL_BOOKING, payload: bookingId });
  };

  const updateBookingStatus = (bookingId, status) => {
    dispatch({ type: BOOKING_ACTIONS.UPDATE_BOOKING_STATUS, payload: { bookingId, status } });
  };

  const clearSelections = () => {
    dispatch({ type: BOOKING_ACTIONS.CLEAR_SELECTIONS });
  };

  const setLoading = (loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  };

  const setError = (error) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  };

  // Helper functions
  const isTimeSlotBooked = (date, timeSlot, trainerId) => {
    return state.bookings.some(booking => 
      booking.status !== 'cancelled' &&
      booking.date === date &&
      booking.timeSlot.startTime === timeSlot.startTime &&
      booking.trainer.id === trainerId
    );
  };

  const getBookingsForDate = (date) => {
    return state.bookings.filter(booking => 
      booking.date === date && booking.status !== 'cancelled'
    );
  };

  const getUpcomingBookings = () => {
    const today = new Date().toISOString().split('T')[0];
    return state.bookings.filter(booking => 
      booking.status === 'confirmed' && booking.date >= today
    ).sort((a, b) => new Date(a.date) - new Date(b.date));
  };

  const getPastBookings = () => {
    const today = new Date().toISOString().split('T')[0];
    return state.bookings.filter(booking => 
      booking.date < today || booking.status === 'cancelled'
    ).sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  const value = {
    ...state,
    setSelectedDate,
    setSelectedTimeSlot,
    setSelectedService,
    setSelectedTrainer,
    createBooking,
    cancelBooking,
    updateBookingStatus,
    clearSelections,
    setLoading,
    setError,
    isTimeSlotBooked,
    getBookingsForDate,
    getUpcomingBookings,
    getPastBookings,
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};

// Hook to use booking context
export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};

export { BOOKING_ACTIONS };
