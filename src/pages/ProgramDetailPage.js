import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Target, Users, Star, CheckCircle, Play, Calendar, Award } from 'lucide-react';
import Button from '../components/Button';
import { programs } from '../data/mockData';
import { useCart } from '../context/CartContext';

const ProgramDetailPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState(0);

  const program = programs.find(p => p.id === id);

  if (!program) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Program Not Found
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            The program you're looking for doesn't exist or has been removed.
          </p>
          <Button href="/programs">Back to Programs</Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(program, 1);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < Math.floor(rating)
            ? 'text-yellow-400 fill-current'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            to="/programs"
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Programs
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Program Image */}
            <div className="relative">
              <img
                src={program.image}
                alt={program.name}
                className="w-full rounded-2xl shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
              
              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg">
                  <Play className="w-8 h-8 text-blue-600 ml-1" />
                </button>
              </div>
            </div>

            {/* Program Info */}
            <div>
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium">
                  {program.category}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {program.name}
              </h1>

              <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
                {program.description}
              </p>

              {/* Rating */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex">
                  {renderStars(program.rating)}
                </div>
                <span className="text-gray-600 dark:text-gray-400">
                  {program.rating} ({program.reviews} reviews)
                </span>
              </div>

              {/* Key Info */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Duration</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{program.duration}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Target className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Difficulty</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{program.difficulty}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Participants</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{program.reviews}+</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Equipment</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{program.equipment}</p>
                  </div>
                </div>
              </div>

              {/* Price and CTA */}
              <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 mb-8">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">One-time payment</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                      ${program.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-green-600 dark:text-green-400 font-medium">
                      Lifetime Access
                    </p>
                  </div>
                </div>
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={handleAddToCart}
                >
                  Add to Cart - ${program.price.toFixed(2)}
                </Button>
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center mt-4">
                  30-day money-back guarantee
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Features */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            What's Included
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {program.features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                <p className="text-gray-700 dark:text-gray-300">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Schedule */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Program Structure
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card p-6 text-center">
              <Calendar className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Week 1-2
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Foundation building and form mastery
              </p>
            </div>
            <div className="card p-6 text-center">
              <Calendar className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Week 3-4
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Progressive overload and intensity increase
              </p>
            </div>
            <div className="card p-6 text-center">
              <Calendar className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Week 5-6
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Advanced techniques and challenges
              </p>
            </div>
            <div className="card p-6 text-center">
              <Calendar className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Week 7-8
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Peak performance and final assessment
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Programs */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Related Programs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs
              .filter(p => p.id !== program.id && p.category === program.category)
              .slice(0, 3)
              .map(relatedProgram => (
                <div key={relatedProgram.id} className="card">
                  <img
                    src={relatedProgram.image}
                    alt={relatedProgram.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {relatedProgram.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {relatedProgram.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-gray-900 dark:text-white">
                        ${relatedProgram.price.toFixed(2)}
                      </span>
                      <Button variant="outline" size="sm" href={`/programs/${relatedProgram.id}`}>
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProgramDetailPage;
