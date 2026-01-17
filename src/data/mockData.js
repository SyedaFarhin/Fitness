// Mock data for fitness programs and products
export const services = [
  {
    id: 'personal-training',
    name: 'Personal Training',
    description: 'One-on-one training sessions tailored to your fitness goals',
    priceMultiplier: 1,
    duration: '60 minutes',
    features: ['Custom workout plan', 'Nutrition guidance', 'Progress tracking', 'Flexible scheduling']
  },
  {
    id: 'group-classes',
    name: 'Group Classes',
    description: 'Energetic group fitness classes with motivating instructors',
    priceMultiplier: 0.6,
    duration: '60 minutes',
    features: ['Group motivation', 'Varied workouts', 'Social environment', 'Cost-effective']
  },
  {
    id: 'nutrition-consultation',
    name: 'Nutrition Consultation',
    description: 'Expert nutrition advice and meal planning for optimal health',
    priceMultiplier: 1.2,
    duration: '45 minutes',
    features: ['Personalized meal plans', 'Dietary analysis', 'Supplement guidance', 'Follow-up support']
  },
  {
    id: 'physical-therapy',
    name: 'Physical Therapy',
    description: 'Rehabilitation and injury prevention with certified therapists',
    priceMultiplier: 1.5,
    duration: '60 minutes',
    features: ['Injury rehabilitation', 'Pain management', 'Prevention strategies', 'Recovery plans']
  }
];

export const programs = [
  {
    id: 'strength-basics',
    name: 'Strength Training Basics',
    category: 'Strength',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
    rating: 4.8,
    reviews: 234,
    description: 'Perfect for beginners looking to build strength with proper form and progressive overload.',
    duration: '8 weeks',
    difficulty: 'Beginner',
    equipment: 'Basic gym equipment',
    type: 'program',
    features: [
      '24 workout sessions',
      'Exercise video library',
      'Nutrition guide',
      'Progress tracking',
      'Mobile app access'
    ]
  },
  {
    id: 'hiit-challenge',
    name: '30-Day HIIT Challenge',
    category: 'Cardio',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1603287681836-b6515dadeb57?w=400',
    rating: 4.9,
    reviews: 189,
    description: 'High-intensity interval training to burn fat and improve cardiovascular fitness.',
    duration: '30 days',
    difficulty: 'Intermediate',
    equipment: 'Minimal equipment',
    type: 'program',
    features: [
      '30 daily workouts',
      'Warm-up and cool-down routines',
      'Calorie tracking',
      'Heart rate zones',
      'Community support'
    ]
  },
  {
    id: 'weight-loss-system',
    name: 'Complete Weight Loss System',
    category: 'Weight Loss',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1576671081837-eb91602575a9?w=400',
    rating: 4.7,
    reviews: 412,
    description: 'Comprehensive program combining workouts, nutrition, and lifestyle changes for sustainable weight loss.',
    duration: '12 weeks',
    difficulty: 'All levels',
    equipment: 'Basic equipment',
    type: 'program',
    features: [
      '84 workout sessions',
      'Custom meal plans',
      'Weekly coaching calls',
      'Body composition tracking',
      'Mindfulness exercises'
    ]
  },
  {
    id: 'yoga-flow',
    name: 'Yoga Flow for Flexibility',
    category: 'Yoga',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400',
    rating: 4.9,
    reviews: 156,
    description: 'Improve flexibility, balance, and mental clarity with guided yoga sessions.',
    duration: '6 weeks',
    difficulty: 'Beginner',
    equipment: 'Yoga mat',
    type: 'program',
    features: [
      '18 yoga sessions',
      'Meditation practices',
      'Breathing techniques',
      'Flexibility assessments',
      'Stress management tips'
    ]
  }
];

export const products = [
  {
    id: 'whey-protein',
    name: 'Premium Whey Protein',
    category: 'Supplements',
    price: 54.99,
    image: 'https://images.unsplash.com/photo-1607623814075-e8df3c4b8856?w=400',
    rating: 4.6,
    reviews: 892,
    description: 'High-quality whey protein powder for muscle recovery and growth.',
    inStock: true,
    discount: 10,
    type: 'product',
    variants: [
      { name: 'Chocolate', price: 54.99 },
      { name: 'Vanilla', price: 54.99 },
      { name: 'Strawberry', price: 54.99 }
    ]
  },
  {
    id: 'pre-workout',
    name: 'Explosion Pre-Workout',
    category: 'Supplements',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
    rating: 4.5,
    reviews: 445,
    description: 'Energy-boosting pre-workout formula for enhanced performance.',
    inStock: true,
    type: 'product',
    variants: [
      { name: 'Fruit Punch', price: 39.99 },
      { name: 'Blue Raspberry', price: 39.99 }
    ]
  },
  {
    id: 'resistance-bands',
    name: 'Professional Resistance Bands Set',
    category: 'Fitness Gear',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa574a?w=400',
    rating: 4.7,
    reviews: 234,
    description: 'Complete set of resistance bands for full-body workouts.',
    inStock: true,
    type: 'product',
    variants: [
      { name: '5 Band Set', price: 29.99 },
      { name: '11 Band Set', price: 49.99 }
    ]
  },
  {
    id: 'yoga-mat',
    name: 'Premium Yoga Mat',
    category: 'Fitness Gear',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400',
    rating: 4.8,
    reviews: 567,
    description: 'Extra-thick, non-slip yoga mat for comfortable practice.',
    inStock: true,
    discount: 15,
    type: 'product',
    variants: [
      { name: 'Purple', price: 34.99 },
      { name: 'Blue', price: 34.99 },
      { name: 'Black', price: 34.99 }
    ]
  },
  {
    id: 'adjustable-dumbbells',
    name: 'Adjustable Dumbbells Set',
    category: 'Fitness Gear',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1517836357473-daf2a40a7059?w=400',
    rating: 4.9,
    reviews: 128,
    description: 'Space-saving adjustable dumbbells with multiple weight options.',
    inStock: false,
    type: 'product',
    variants: [
      { name: '5-50 lbs', price: 199.99 },
      { name: '10-70 lbs', price: 299.99 }
    ]
  },
  {
    id: 'protein-bars',
    name: 'Protein Bars Variety Pack',
    category: 'Supplements',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1607623814075-e8df3c4b8856?w=400',
    rating: 4.4,
    reviews: 789,
    description: 'Delicious protein bars for on-the-go nutrition.',
    inStock: true,
    discount: 5,
    type: 'product',
    variants: [
      { name: '12 Pack', price: 24.99 },
      { name: '24 Pack', price: 44.99 }
    ]
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c7cd?w=100',
    program: 'Strength Training Basics',
    rating: 5,
    text: 'This program completely transformed my approach to fitness. The clear instructions and progressive structure helped me build confidence and strength.',
    results: 'Lost 15 lbs, gained 8 lbs muscle'
  },
  {
    id: 2,
    name: 'Mike Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    program: '30-Day HIIT Challenge',
    rating: 5,
    text: 'The HIIT challenge was intense but incredibly effective. I saw results within the first week and my endurance has never been better.',
    results: 'Lost 12 lbs in 30 days'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
    program: 'Yoga Flow for Flexibility',
    rating: 5,
    text: 'As someone who was always stiff, this yoga program has been life-changing. I feel more flexible and less stressed.',
    results: 'Improved flexibility by 40%'
  }
];

export const trainers = [
  {
    id: 1,
    name: 'Alex Thompson',
    title: 'Strength & Conditioning Coach',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200',
    specialties: ['Personal Training', 'Strength Training', 'Powerlifting', 'Athletic Performance'],
    experience: '10+ years',
    certification: 'NSCA-CSCS',
    bio: 'Former Division 1 athlete turned elite coach, specializing in strength development and athletic performance.',
    rating: 4.9,
    reviews: 156,
    location: 'Main Gym - Floor 1',
    hourlyRate: 85
  },
  {
    id: 2,
    name: 'Jessica Martinez',
    title: 'Yoga & Mindfulness Instructor',
    image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=200',
    specialties: ['Group Classes', 'Vinyasa Yoga', 'Meditation', 'Stress Management'],
    experience: '8+ years',
    certification: 'RYT-500',
    bio: 'Certified yoga instructor passionate about helping others find balance through movement and mindfulness.',
    rating: 4.8,
    reviews: 203,
    location: 'Studio A - Floor 2',
    hourlyRate: 75
  },
  {
    id: 3,
    name: 'David Kim',
    title: 'HIIT & Cardio Specialist',
    image: 'https://images.unsplash.com/photo-1603287681836-b6515dadeb57?w=200',
    specialties: ['Group Classes', 'HIIT', 'Cardio Conditioning', 'Weight Loss'],
    experience: '12+ years',
    certification: 'ACE-CPT',
    bio: 'High-energy fitness expert focused on helping clients achieve their weight loss and cardiovascular goals.',
    rating: 4.7,
    reviews: 189,
    location: 'Main Gym - Floor 1',
    hourlyRate: 80
  },
  {
    id: 4,
    name: 'Sarah Johnson',
    title: 'Nutrition & Wellness Coach',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b332c7cd?w=200',
    specialties: ['Nutrition', 'Nutrition Consultation', 'Weight Management', 'Meal Planning'],
    experience: '6+ years',
    certification: 'CNC',
    bio: 'Registered nutritionist helping clients achieve their health goals through personalized nutrition plans.',
    rating: 4.9,
    reviews: 145,
    location: 'Consultation Room - Floor 2',
    hourlyRate: 90
  },
  {
    id: 5,
    name: 'Michael Chen',
    title: 'Physical Therapy Specialist',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    specialties: ['Physical Therapy', 'Injury Rehabilitation', 'Pain Management', 'Recovery'],
    experience: '15+ years',
    certification: 'DPT',
    bio: 'Doctor of Physical Therapy specializing in sports injuries and rehabilitation.',
    rating: 4.8,
    reviews: 178,
    location: 'Therapy Center - Floor 3',
    hourlyRate: 120
  },
  {
    id: 6,
    name: 'Emily Rodriguez',
    title: 'Pilates & Core Specialist',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
    specialties: ['Group Classes', 'Pilates', 'Core Training', 'Flexibility'],
    experience: '7+ years',
    certification: 'PMA-CPT',
    bio: 'Pilates expert focused on building core strength and improving flexibility.',
    rating: 4.6,
    reviews: 134,
    location: 'Studio B - Floor 2',
    hourlyRate: 70
  }
];
