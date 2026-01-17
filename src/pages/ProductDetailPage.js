import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Star, CheckCircle, Package, Truck, Shield, Heart } from 'lucide-react';
import Button from '../components/Button';
import { products } from '../data/mockData';
import { useCart } from '../context/CartContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Product Not Found
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Button href="/store">Back to Store</Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    const selectedProduct = product.variants 
      ? { ...product, price: product.variants[selectedVariant].price, variant: product.variants[selectedVariant].name }
      : product;
    
    addToCart(selectedProduct, quantity);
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

  const currentPrice = product.variants ? product.variants[selectedVariant].price : product.price;
  const discountedPrice = product.discount ? currentPrice * (1 - product.discount / 100) : currentPrice;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Breadcrumb */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <Link to="/store" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
              Store
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 dark:text-white">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Details */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/store"
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Store
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full rounded-2xl shadow-lg"
                />
                
                {/* Discount badge */}
                {product.discount && (
                  <span className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-md text-sm font-semibold">
                    -{product.discount}% OFF
                  </span>
                )}
                
                {/* Wishlist button */}
                <button
                  className="absolute top-4 right-4 p-3 bg-white dark:bg-gray-800 rounded-full shadow-md hover:shadow-lg transition-shadow"
                  aria-label="Add to wishlist"
                >
                  <Heart className="w-5 h-5 text-gray-600 dark:text-gray-400 hover:text-red-500" />
                </button>
              </div>
              
              {/* Thumbnail gallery */}
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square rounded-lg overflow-hidden border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500 transition-colors cursor-pointer">
                    <img
                      src={product.image}
                      alt={`${product.name} view ${i}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium">
                  {product.category}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {product.name}
              </h1>

              <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
                {product.description}
              </p>

              {/* Rating */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex">
                  {renderStars(product.rating)}
                </div>
                <span className="text-gray-600 dark:text-gray-400">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              {/* Variants */}
              {product.variants && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Select Option
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {product.variants.map((variant, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedVariant(index)}
                        className={`px-4 py-3 rounded-lg border-2 transition-colors ${
                          selectedVariant === index
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                            : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        <div className="text-sm font-medium">{variant.name}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          ${variant.price.toFixed(2)}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Quantity
                </label>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-lg border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-20 text-center input-field"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-lg border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Price and CTA */}
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 mb-8">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    {product.discount ? (
                      <div className="flex items-center space-x-3">
                        <p className="text-3xl font-bold text-gray-900 dark:text-white">
                          ${discountedPrice.toFixed(2)}
                        </p>
                        <p className="text-xl text-gray-500 line-through">
                          ${currentPrice.toFixed(2)}
                        </p>
                      </div>
                    ) : (
                      <p className="text-3xl font-bold text-gray-900 dark:text-white">
                        ${currentPrice.toFixed(2)}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    {product.inStock ? (
                      <p className="text-sm text-green-600 dark:text-green-400 font-medium">
                        In Stock
                      </p>
                    ) : (
                      <p className="text-sm text-red-600 dark:text-red-400 font-medium">
                        Out of Stock
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="flex space-x-4">
                  <Button
                    variant="primary"
                    size="lg"
                    className="flex-1"
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    disabled={!product.inStock}
                  >
                    Buy Now
                  </Button>
                </div>
              </div>

              {/* Product Features */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="flex items-center space-x-3">
                  <Truck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Free Shipping</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">On orders over $50</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Quality Guarantee</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Premium products only</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Package className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Fast Delivery</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">2-3 business days</p>
                  </div>
                </div>
              </div>

              {/* Product Details */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Product Details
                </h3>
                <div className="space-y-3">
                  <div className="flex">
                    <span className="w-32 text-sm text-gray-500 dark:text-gray-400">Category:</span>
                    <span className="text-sm text-gray-900 dark:text-white">{product.category}</span>
                  </div>
                  <div className="flex">
                    <span className="w-32 text-sm text-gray-500 dark:text-gray-400">Weight:</span>
                    <span className="text-sm text-gray-900 dark:text-white">Varies by option</span>
                  </div>
                  <div className="flex">
                    <span className="w-32 text-sm text-gray-500 dark:text-gray-400">Shipping:</span>
                    <span className="text-sm text-gray-900 dark:text-white">Free on orders $50+</span>
                  </div>
                  <div className="flex">
                    <span className="w-32 text-sm text-gray-500 dark:text-gray-400">Returns:</span>
                    <span className="text-sm text-gray-900 dark:text-white">30-day return policy</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Related Products
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products
              .filter(p => p.id !== product.id && p.category === product.category)
              .slice(0, 4)
              .map(relatedProduct => (
                <div key={relatedProduct.id} className="card">
                  <img
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-1">
                      {relatedProduct.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
                      {relatedProduct.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        ${relatedProduct.price.toFixed(2)}
                      </span>
                      <Button variant="outline" size="sm" href={`/store/${relatedProduct.id}`}>
                        View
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

export default ProductDetailPage;
