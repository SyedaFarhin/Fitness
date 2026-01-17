import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, ShoppingBag, Calendar as CalendarIcon, Award, Settings, LogOut, Package, Heart, CreditCard, MapPin, Mail, Phone, Clock, AlertCircle, X } from 'lucide-react';
import Button from '../components/Button';
import { useBooking } from '../context/BookingContext';

const AccountPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [purchasedPrograms, setPurchasedPrograms] = useState([]);
  const { getUpcomingBookings, getPastBookings, cancelBooking } = useBooking();

  useEffect(() => {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userEmail = localStorage.getItem('userEmail');
    const userName = localStorage.getItem('userName');

    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    // Set user data
    setUser({
      name: userName || 'John Doe',
      email: userEmail || 'john@example.com',
      memberSince: 'January 2024',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    });

    // Mock orders data
    setOrders([
      {
        id: 'FP123456',
        date: '2024-01-15',
        status: 'Delivered',
        total: 89.99,
        items: [
          { name: 'Premium Whey Protein', quantity: 1, price: 54.99 },
          { name: 'Resistance Bands Set', quantity: 1, price: 35.00 }
        ]
      },
      {
        id: 'FP123457',
        date: '2024-01-10',
        status: 'Processing',
        total: 49.99,
        items: [
          { name: 'Strength Training Basics', quantity: 1, price: 49.99 }
        ]
      }
    ]);

    // Mock purchased programs
    setPurchasedPrograms([
      {
        id: 'strength-basics',
        name: 'Strength Training Basics',
        progress: 65,
        nextWorkout: 'Day 12 - Upper Body Focus',
        completedWorkouts: 8,
        totalWorkouts: 12
      },
      {
        id: 'hiit-challenge',
        name: '30-Day HIIT Challenge',
        progress: 30,
        nextWorkout: 'Day 9 - Core Blast',
        completedWorkouts: 9,
        totalWorkouts: 30
      }
    ]);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    navigate('/');
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'bookings', label: 'My Bookings', icon: CalendarIcon },
    { id: 'orders', label: 'Order History', icon: ShoppingBag },
    { id: 'programs', label: 'My Programs', icon: Award },
    { id: 'profile', label: 'Profile Settings', icon: Settings },
  ];

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-24 h-24 rounded-full"
            />
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {user.name}
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{user.email}</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
                <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
                  <CalendarIcon className="w-4 h-4" />
                  <span>Member since {user.memberSince}</span>
                </div>
                <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
                  <Award className="w-4 h-4" />
                  <span>Fitness Enthusiast</span>
                </div>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="flex items-center space-x-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
                    <div className="flex items-center space-x-3 mb-2">
                      <Package className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                      <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100">
                        Total Orders
                      </h3>
                    </div>
                    <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">
                      {orders.length}
                    </p>
                    <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                      Lifetime purchases
                    </p>
                  </div>

                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6">
                    <div className="flex items-center space-x-3 mb-2">
                      <Award className="w-8 h-8 text-green-600 dark:text-green-400" />
                      <h3 className="text-lg font-semibold text-green-900 dark:text-green-100">
                        Active Programs
                      </h3>
                    </div>
                    <p className="text-3xl font-bold text-green-900 dark:text-green-100">
                      {purchasedPrograms.length}
                    </p>
                    <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                      In progress
                    </p>
                  </div>

                  <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6">
                    <div className="flex items-center space-x-3 mb-2">
                      <Heart className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                      <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-100">
                        Fitness Points
                      </h3>
                    </div>
                    <p className="text-3xl font-bold text-purple-900 dark:text-purple-100">
                      1,250
                    </p>
                    <p className="text-sm text-purple-700 dark:text-purple-300 mt-1">
                      Earn rewards
                    </p>
                  </div>

                  <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-6">
                    <div className="flex items-center space-x-3 mb-2">
                      <CalendarIcon className="w-8 h-8 text-orange-600 dark:text-orange-400" />
                      <h3 className="text-lg font-semibold text-orange-900 dark:text-orange-100">
                        Upcoming Bookings
                      </h3>
                    </div>
                    <p className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                      {getUpcomingBookings().length}
                    </p>
                    <p className="text-sm text-orange-700 dark:text-orange-300 mt-1">
                      Scheduled sessions
                    </p>
                  </div>
                </div>

                {/* Recent Orders */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Recent Orders
                  </h3>
                  <div className="space-y-4">
                    {orders.slice(0, 2).map((order) => (
                      <div key={order.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              Order #{order.id}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {new Date(order.date).toLocaleDateString()}
                            </p>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            order.status === 'Delivered'
                              ? 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400'
                              : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            {order.items.length} items
                          </p>
                          <p className="font-semibold text-gray-900 dark:text-white">
                            ${order.total.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" href="#" className="mt-4">
                    View All Orders
                  </Button>
                </div>

                {/* Recent Activity */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Recent Activity
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-600 dark:text-gray-300">
                        Completed workout "Day 11 - Lower Body Strength"
                      </span>
                      <span className="text-gray-500 dark:text-gray-400">2 hours ago</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-600 dark:text-gray-300">
                        Purchased "30-Day HIIT Challenge"
                      </span>
                      <span className="text-gray-500 dark:text-gray-400">2 days ago</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span className="text-gray-600 dark:text-gray-300">
                        Booked session with Sarah Johnson
                      </span>
                      <span className="text-gray-500 dark:text-gray-400">3 days ago</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-gray-600 dark:text-gray-300">
                        Earned 50 fitness points
                      </span>
                      <span className="text-gray-500 dark:text-gray-400">3 days ago</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Bookings Tab */}
            {activeTab === 'bookings' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    My Bookings
                  </h3>
                  <Button href="/booking" variant="primary" size="sm">
                    Book New Session
                  </Button>
                </div>

                {/* Upcoming Bookings */}
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-4">
                    Upcoming Sessions
                  </h4>
                  {getUpcomingBookings().length > 0 ? (
                    <div className="space-y-4">
                      {getUpcomingBookings().map((booking) => (
                        <div key={booking.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div className="flex items-start space-x-4">
                              <img
                                src={booking.trainer.image}
                                alt={booking.trainer.name}
                                className="w-12 h-12 rounded-full object-cover"
                              />
                              <div>
                                <h4 className="font-semibold text-gray-900 dark:text-white">
                                  {booking.service.name}
                                </h4>
                                <p className="text-sm text-gray-600 dark:text-gray-300">
                                  with {booking.trainer.name}
                                </p>
                                <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
                                  <div className="flex items-center space-x-1">
                                    <CalendarIcon className="w-4 h-4" />
                                    <span>{new Date(booking.date).toLocaleDateString()}</span>
                                  </div>
                                  <div className="flex items-center space-x-1">
                                    <Clock className="w-4 h-4" />
                                    <span>{booking.timeSlot.display}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-2 ${
                                booking.status === 'confirmed'
                                  ? 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400'
                                  : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400'
                              }`}>
                                {booking.status}
                              </span>
                              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                                ${booking.total.toFixed(2)}
                              </p>
                            </div>
                          </div>

                          <div className="flex space-x-4">
                            <Button variant="outline" size="sm">
                              Reschedule
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => cancelBooking(booking.id)}
                              className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <CalendarIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        No upcoming bookings
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-6">
                        Book a session to get started with your fitness journey.
                      </p>
                      <Button href="/booking">Book a Session</Button>
                    </div>
                  )}
                </div>

                {/* Past Bookings */}
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-4">
                    Past Sessions
                  </h4>
                  {getPastBookings().length > 0 ? (
                    <div className="space-y-4">
                      {getPastBookings().slice(0, 3).map((booking) => (
                        <div key={booking.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 opacity-75">
                          <div className="flex justify-between items-center">
                            <div>
                              <h4 className="font-medium text-gray-900 dark:text-white">
                                {booking.service.name}
                              </h4>
                              <p className="text-sm text-gray-600 dark:text-gray-300">
                                {booking.trainer.name} • {new Date(booking.date).toLocaleDateString()}
                              </p>
                            </div>
                            <div className="text-right">
                              <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                                booking.status === 'cancelled'
                                  ? 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400'
                                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                              }`}>
                                {booking.status}
                              </span>
                              <p className="text-sm font-medium text-gray-900 dark:text-white mt-1">
                                ${booking.total.toFixed(2)}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-gray-500 dark:text-gray-400">
                        No past sessions yet
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Order History
                </h3>
                {orders.length > 0 ? (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                              Order #{order.id}
                            </h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              Placed on {new Date(order.date).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-2 ${
                              order.status === 'Delivered'
                                ? 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400'
                                : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400'
                            }`}>
                              {order.status}
                            </span>
                            <p className="text-lg font-semibold text-gray-900 dark:text-white">
                              ${order.total.toFixed(2)}
                            </p>
                          </div>
                        </div>
                        
                        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                          <h5 className="font-medium text-gray-900 dark:text-white mb-3">Items</h5>
                          <div className="space-y-2">
                            {order.items.map((item, index) => (
                              <div key={index} className="flex justify-between text-sm">
                                <span className="text-gray-600 dark:text-gray-300">
                                  {item.name} × {item.quantity}
                                </span>
                                <span className="font-medium text-gray-900 dark:text-white">
                                  ${(item.price * item.quantity).toFixed(2)}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex space-x-4 mt-6">
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                          {order.status === 'Delivered' && (
                            <Button variant="outline" size="sm">
                              Track Package
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      No orders yet
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                      Start shopping to see your order history here.
                    </p>
                    <Button href="/store">Start Shopping</Button>
                  </div>
                )}
              </div>
            )}

            {/* Programs Tab */}
            {activeTab === 'programs' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  My Programs
                </h3>
                {purchasedPrograms.length > 0 ? (
                  <div className="space-y-6">
                    {purchasedPrograms.map((program) => (
                      <div key={program.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                              {program.name}
                            </h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              Next: {program.nextWorkout}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                              Progress
                            </p>
                            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                              {program.progress}%
                            </p>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-4">
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${program.progress}%` }}
                            ></div>
                          </div>
                        </div>

                        <div className="flex justify-between items-center text-sm text-gray-600 dark:text-gray-300 mb-4">
                          <span>{program.completedWorkouts} of {program.totalWorkouts} workouts completed</span>
                          <span>{program.totalWorkouts - program.completedWorkouts} remaining</span>
                        </div>

                        <div className="flex space-x-4">
                          <Button variant="primary" size="sm">
                            Continue Program
                          </Button>
                          <Button variant="outline" size="sm">
                            View Schedule
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Award className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      No programs yet
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                      Purchase a program to start your fitness journey.
                    </p>
                    <Button href="/programs">Browse Programs</Button>
                  </div>
                )}
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                    Profile Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        defaultValue={user.name.split(' ')[0]}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        defaultValue={user.name.split(' ')[1]}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="email"
                          defaultValue={user.email}
                          className="input-field pl-10"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Phone
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="tel"
                          placeholder="+1 (555) 123-4567"
                          className="input-field pl-10"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                    Shipping Address
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Street Address
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          placeholder="123 Fitness Street"
                          className="input-field pl-10"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          City
                        </label>
                        <input type="text" placeholder="New York" className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          State
                        </label>
                        <input type="text" placeholder="NY" className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          ZIP Code
                        </label>
                        <input type="text" placeholder="10001" className="input-field" />
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                    Payment Methods
                  </h3>
                  <div className="space-y-4">
                    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <CreditCard className="w-5 h-5 text-gray-400" />
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              •••• 4242
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              Expires 12/25
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 text-xs rounded-full">
                            Default
                          </span>
                          <Button variant="outline" size="sm">
                            Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" fullWidth>
                      Add Payment Method
                    </Button>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Button variant="primary">Save Changes</Button>
                  <Button variant="outline">Cancel</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
