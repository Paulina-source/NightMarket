import { Dish } from '@/contexts/BasketContext';

export interface Vendor {
  id: string;
  name: string;
  description: string;
  image: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: number;
  minimumOrder: number;
  isPopular?: boolean;
  cuisine: string[];
}

export const vendors: Vendor[] = [
  {
    id: 'vendor_1',
    name: 'Mama Akosua\'s Kitchen',
    description: 'Authentic Ghanaian home cooking with love',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
    rating: 4.8,
    deliveryTime: '25-35 min',
    deliveryFee: 5,
    minimumOrder: 15,
    isPopular: true,
    cuisine: ['Ghanaian', 'Traditional'],
  },
  {
    id: 'vendor_2',
    name: 'Jollof Palace',
    description: 'The best jollof rice in Accra',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
    rating: 4.6,
    deliveryTime: '20-30 min',
    deliveryFee: 3,
    minimumOrder: 12,
    isPopular: true,
    cuisine: ['Ghanaian', 'Rice Dishes'],
  },
  {
    id: 'vendor_3',
    name: 'Kelewele Corner',
    description: 'Spicy plantain and street food favorites',
    image: 'https://images.unsplash.com/photo-1587334274328-64186a80aeee?w=400&h=300&fit=crop',
    rating: 4.5,
    deliveryTime: '15-25 min',
    deliveryFee: 2,
    minimumOrder: 8,
    cuisine: ['Street Food', 'Snacks'],
  },
  {
    id: 'vendor_4',
    name: 'Banku & Tilapia Spot',
    description: 'Fresh fish with traditional banku',
    image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=400&h=300&fit=crop',
    rating: 4.7,
    deliveryTime: '30-40 min',
    deliveryFee: 4,
    minimumOrder: 20,
    cuisine: ['Ghanaian', 'Seafood'],
  },
  {
    id: 'vendor_5',
    name: 'Waakye Junction',
    description: 'Traditional waakye with all the fixings',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop',
    rating: 4.4,
    deliveryTime: '20-30 min',
    deliveryFee: 3,
    minimumOrder: 10,
    cuisine: ['Ghanaian', 'Traditional'],
  },
];

export const dishes: Dish[] = [
  // Mama Akosua's Kitchen
  {
    id: 'dish_1',
    name: 'Jollof Rice with Chicken',
    description: 'Perfectly spiced jollof rice with tender grilled chicken',
    price: 18,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
    category: 'Main Course',
    vendorId: 'vendor_1',
    isPopular: true,
  },
  {
    id: 'dish_2',
    name: 'Banku with Tilapia',
    description: 'Fresh tilapia with traditional banku and pepper sauce',
    price: 22,
    image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=400&h=300&fit=crop',
    category: 'Main Course',
    vendorId: 'vendor_1',
  },
  {
    id: 'dish_3',
    name: 'Kelewele',
    description: 'Spicy fried plantain cubes with ginger and pepper',
    price: 8,
    image: 'https://images.unsplash.com/photo-1587334274328-64186a80aeee?w=400&h=300&fit=crop',
    category: 'Appetizer',
    vendorId: 'vendor_1',
    isPopular: true,
  },
  {
    id: 'dish_4',
    name: 'Fufu with Light Soup',
    description: 'Traditional fufu with goat meat light soup',
    price: 25,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
    category: 'Main Course',
    vendorId: 'vendor_1',
  },

  // Jollof Palace
  {
    id: 'dish_5',
    name: 'Party Jollof Rice',
    description: 'Smoky party-style jollof rice with beef',
    price: 16,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
    category: 'Main Course',
    vendorId: 'vendor_2',
    isPopular: true,
  },
  {
    id: 'dish_6',
    name: 'Coconut Rice',
    description: 'Fragrant coconut rice with vegetables',
    price: 14,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop',
    category: 'Main Course',
    vendorId: 'vendor_2',
  },
  {
    id: 'dish_7',
    name: 'Fried Rice',
    description: 'Mixed fried rice with chicken and vegetables',
    price: 15,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop',
    category: 'Main Course',
    vendorId: 'vendor_2',
  },

  // Kelewele Corner
  {
    id: 'dish_8',
    name: 'Kelewele Special',
    description: 'Extra spicy kelewele with groundnuts',
    price: 10,
    image: 'https://images.unsplash.com/photo-1587334274328-64186a80aeee?w=400&h=300&fit=crop',
    category: 'Snack',
    vendorId: 'vendor_3',
    isPopular: true,
  },
  {
    id: 'dish_9',
    name: 'Bofrot',
    description: 'Sweet Ghanaian donuts, perfect with tea',
    price: 6,
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop',
    category: 'Dessert',
    vendorId: 'vendor_3',
  },
  {
    id: 'dish_10',
    name: 'Meat Pie',
    description: 'Flaky pastry filled with spiced minced meat',
    price: 7,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop',
    category: 'Snack',
    vendorId: 'vendor_3',
  },

  // Banku & Tilapia Spot
  {
    id: 'dish_11',
    name: 'Grilled Tilapia with Banku',
    description: 'Whole grilled tilapia with banku and shito',
    price: 28,
    image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=400&h=300&fit=crop',
    category: 'Main Course',
    vendorId: 'vendor_4',
    isPopular: true,
  },
  {
    id: 'dish_12',
    name: 'Red Red',
    description: 'Black-eyed peas stew with fried plantain',
    price: 12,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
    category: 'Main Course',
    vendorId: 'vendor_4',
  },

  // Waakye Junction
  {
    id: 'dish_13',
    name: 'Waakye with Wele',
    description: 'Rice and beans with cow skin and boiled egg',
    price: 15,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop',
    category: 'Main Course',
    vendorId: 'vendor_5',
    isPopular: true,
  },
  {
    id: 'dish_14',
    name: 'Waakye with Fish',
    description: 'Traditional waakye with fried fish',
    price: 18,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop',
    category: 'Main Course',
    vendorId: 'vendor_5',
  },
];

export const getVendorById = (id: string): Vendor | undefined => {
  return vendors.find(vendor => vendor.id === id);
};

export const getDishesByVendor = (vendorId: string): Dish[] => {
  return dishes.filter(dish => dish.vendorId === vendorId);
};

export const getPopularDishes = (): Dish[] => {
  return dishes.filter(dish => dish.isPopular);
};

export const getAffordableDishes = (maxPrice: number = 20): Dish[] => {
  return dishes.filter(dish => dish.price <= maxPrice);
};