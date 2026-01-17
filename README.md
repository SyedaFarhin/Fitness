# FitPro - Modern Fitness E-Commerce Website

A comprehensive fitness website built with React and Tailwind CSS, featuring workout programs, e-commerce functionality, and user account management.

## 🚀 Features

### Core Functionality
- **Landing Page**: Hero section with fitness branding, testimonials, and trainer highlights
- **Programs & Services**: Browse and purchase workout programs (strength, cardio, weight loss, yoga)
- **E-Commerce Store**: Shop for supplements, fitness gear, and training plans
- **Shopping Cart**: Full cart functionality with quantity updates and item management
- **Checkout System**: Multi-step checkout with billing, shipping, and payment forms
- **User Accounts**: Login, registration, and account management with order history

### Technical Features
- **React 18**: Modern React with functional components and hooks
- **React Router**: Client-side routing for seamless navigation
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Dark Mode**: Complete dark mode support with system preference detection
- **State Management**: Context API for cart state management
- **Responsive Design**: Mobile-first approach with tablet and desktop optimization
- **Accessibility**: ARIA labels and semantic HTML throughout
- **Component Architecture**: Reusable components with clean separation of concerns

## 🛠️ Tech Stack

- **Frontend**: React 18, React Router DOM
- **Styling**: Tailwind CSS, PostCSS, Autoprefixer
- **Icons**: Lucide React
- **State Management**: React Context API
- **Build Tool**: Create React App (React Scripts)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fitness-ecommerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
fitness-ecommerce/
├── public/
│   └── index.html
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.js
│   │   ├── Footer.js
│   │   ├── Button.js
│   │   └── ProductCard.js
│   ├── context/            # React Context for state management
│   │   └── CartContext.js
│   ├── data/               # Mock data and constants
│   │   └── mockData.js
│   ├── pages/              # Page components
│   │   ├── LandingPage.js
│   │   ├── ProgramsPage.js
│   │   ├── StorePage.js
│   │   ├── CartPage.js
│   │   ├── CheckoutPage.js
│   │   ├── LoginPage.js
│   │   ├── RegisterPage.js
│   │   ├── AccountPage.js
│   │   ├── ProgramDetailPage.js
│   │   └── ProductDetailPage.js
│   ├── utils/              # Utility functions
│   │   └── darkMode.js
│   ├── App.js              # Main App component with routing
│   ├── index.css           # Global styles and Tailwind imports
│   └── index.js            # Application entry point
├── package.json
├── tailwind.config.js      # Tailwind CSS configuration
└── postcss.config.js       # PostCSS configuration
```

## 🎯 Key Components

### Cart System
- **CartContext**: Global state management for shopping cart
- **Persistent Storage**: Cart saved to localStorage
- **Quantity Management**: Add, remove, and update item quantities
- **Price Calculation**: Automatic total calculation with tax and shipping

### User Authentication
- **Login/Registration**: Complete auth UI with validation
- **Account Management**: Profile settings, order history, purchased programs
- **Session Management**: Mock authentication with localStorage

### E-Commerce Features
- **Product Catalog**: Filterable product listings with search
- **Product Details**: Detailed product pages with variants and reviews
- **Shopping Cart**: Full cart management with item updates
- **Checkout Process**: Multi-step checkout with form validation
- **Order Management**: Order history and tracking

### Dark Mode
- **System Detection**: Automatically detects system preference
- **Manual Toggle**: User-controlled dark mode switch
- **Persistent Setting**: Saves preference to localStorage
- **Smooth Transitions**: CSS transitions for theme changes

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3b82f6)
- **Secondary**: Gray (#6b7280)
- **Accent**: Red (#ef4444)
- **Success**: Green (#10b981)
- **Warning**: Yellow (#f59e0b)

### Typography
- **Headings**: Bold, hierarchical sizing
- **Body**: Clean, readable text with proper contrast
- **Responsive**: Scales appropriately across devices

### Components
- **Buttons**: Multiple variants (primary, secondary, accent, outline, ghost)
- **Cards**: Consistent styling for products and content
- **Forms**: Accessible form inputs with validation states
- **Navigation**: Responsive header with mobile menu

## 📱 Responsive Design

- **Mobile**: 320px and up - Optimized for touch and small screens
- **Tablet**: 768px and up - Balanced layout for medium screens
- **Desktop**: 1024px and up - Full-featured layout for large screens

## 🔧 Configuration

### Tailwind CSS
```javascript
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1f2937',
        secondary: '#3b82f6',
        accent: '#ef4444'
      }
    }
  },
  plugins: []
}
```

### PostCSS
```javascript
// postcss.config.js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
}
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run build
npm run serve  # Requires serve package: npm install -g serve
```

### Environment Variables
Create a `.env` file in the root directory:
```
REACT_APP_API_URL=http://localhost:3001
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_your_stripe_key
```

## 💳 Payment Integration (Stripe Ready)

The checkout system is structured for easy Stripe integration:

1. **Install Stripe React**
   ```bash
   npm install @stripe/react-stripe-js @stripe/stripe-js
   ```

2. **Update CheckoutPage.js**
   - Replace mock payment processing with Stripe Elements
   - Add payment intent creation on backend
   - Handle payment confirmation

3. **Backend Integration**
   - Create payment intents using Stripe API
   - Handle webhooks for payment confirmation
   - Update order status based on payment results

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watch
```

## 📈 Performance

- **Code Splitting**: Automatic code splitting with React.lazy
- **Image Optimization**: WebP format with fallbacks
- **Bundle Analysis**: Use `npm run build` and analyze with webpack-bundle-analyzer
- **Caching**: Service worker for offline support (PWA ready)

## 🔒 Security Considerations

- **Input Validation**: All forms include client-side validation
- **XSS Prevention**: React automatically escapes JSX content
- **CSRF Protection**: Implement CSRF tokens for API calls
- **Secure Headers**: Configure security headers in production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](../../issues) page
2. Create a new issue with detailed information
3. Join our [Discussions](../../discussions) for community support

## 🗺️ Roadmap

- [ ] Real backend integration with Node.js/Express
- [ ] Stripe payment processing
- [ ] User reviews and ratings
- [ ] Advanced search and filtering
- [ ] Progressive Web App (PWA) features
- [ ] Internationalization (i18n)
- [ ] Analytics integration
- [ ] Social sharing features
- [ ] Live chat support
- [ ] Mobile app development

## 📊 Analytics

Track user behavior and conversion:
- Google Analytics 4 integration
- Custom event tracking for purchases
- Funnel analysis for checkout process
- User engagement metrics

---

**Built with ❤️ using React and Tailwind CSS**
