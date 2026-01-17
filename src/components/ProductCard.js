import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import Button from './Button';

const ProductCard = ({ product, showAddToCart = true }) => {
  const { addToCart } = useCart();
  
  const {
    id,
    name,
    price,
    image,
    category,
    rating,
    reviews,
    description,
    inStock = true,
    discount
  } = product;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < Math.floor(rating)
            ? 'text-yellow-400 fill-current'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  const discountedPrice = discount ? price * (1 - discount / 100) : price;

  return (
    <Link
      to={product.type === 'program' ? `/programs/${id}` : `/store/${id}`}
      className="group block"
    >
      <div className="card overflow-hidden">
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Discount badge */}
          {discount && (
            <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-semibold">
              -{discount}%
            </span>
          )}
          
          {/* Wishlist button */}
          <button
            className="absolute top-2 right-2 p-2 bg-white dark:bg-gray-800 rounded-full shadow-md hover:shadow-lg transition-shadow"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              // Add to wishlist functionality
            }}
            aria-label="Add to wishlist"
          >
            <Heart className="w-4 h-4 text-gray-600 dark:text-gray-400 hover:text-red-500" />
          </button>
          
          {/* Stock indicator */}
          {!inStock && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="bg-red-500 text-white px-4 py-2 rounded-md font-semibold">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Category */}
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
            {category}
          </p>

          {/* Product Name */}
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
            {name}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
            {description}
          </p>

          {/* Rating */}
          {rating && (
            <div className="flex items-center space-x-2 mb-3">
              <div className="flex">
                {renderStars(rating)}
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                ({reviews})
              </span>
            </div>
          )}

          {/* Price and Add to Cart */}
          <div className="flex items-center justify-between">
            <div>
              {discount ? (
                <div className="flex items-center space-x-2">
                  <span className="text-xl font-bold text-gray-900 dark:text-white">
                    ${discountedPrice.toFixed(2)}
                  </span>
                  <span className="text-sm text-gray-500 line-through">
                    ${price.toFixed(2)}
                  </span>
                </div>
              ) : (
                <span className="text-xl font-bold text-gray-900 dark:text-white">
                  ${price.toFixed(2)}
                </span>
              )}
            </div>

            {showAddToCart && inStock && (
              <Button
                variant="primary"
                size="sm"
                onClick={handleAddToCart}
                className="p-2"
              >
                <ShoppingCart className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
