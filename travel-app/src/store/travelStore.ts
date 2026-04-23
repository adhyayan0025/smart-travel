'use client';
import { create } from 'zustand';

// ===== TYPES =====
export interface Package {
  id: string;
  name: string;
  location: string;
  country: string;
  price: number;
  originalPrice: number;
  duration: string;
  rating: number;
  reviews: number;
  image: string;
  tags: string[];
  description: string;
  included: string[];
  highlights: string[];
  category: string;
  available: number;
  popular: boolean;
}

export interface Booking {
  id: string;
  packageId: string;
  packageName: string;
  location: string;
  date: string;
  travelers: number;
  totalPrice: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  userId: string;
  createdAt: string;
  image: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'user' | 'admin';
  joinDate: string;
  bookings: number;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}

interface TravelStore {
  // Auth
  user: User | null;
  isLoggedIn: boolean;
  showLoginModal: boolean;
  showRegisterModal: boolean;

  // Packages
  packages: Package[];
  filteredPackages: Package[];
  searchQuery: string;
  selectedCategory: string;
  priceRange: [number, number];
  sortBy: string;

  // Booking
  selectedPackage: Package | null;
  showBookingModal: boolean;
  bookings: Booking[];
  cart: Package[];

  // UI
  toasts: Toast[];
  isLoading: boolean;
  activePage: string;
  showAIPanel: boolean;
  aiQuery: string;
  aiResults: Package[];
  aiLoading: boolean;

  // Actions
  login: (user: User) => void;
  logout: () => void;
  setShowLoginModal: (v: boolean) => void;
  setShowRegisterModal: (v: boolean) => void;
  setSearchQuery: (q: string) => void;
  setSelectedCategory: (c: string) => void;
  setPriceRange: (r: [number, number]) => void;
  setSortBy: (s: string) => void;
  filterPackages: () => void;
  selectPackage: (p: Package | null) => void;
  setShowBookingModal: (v: boolean) => void;
  addBooking: (b: Booking) => void;
  cancelBooking: (id: string) => void;
  addToast: (t: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  setActivePage: (p: string) => void;
  setShowAIPanel: (v: boolean) => void;
  setAiQuery: (q: string) => void;
  runAISearch: (budget: number, interests: string[]) => void;
}

// ===== MOCK DATA =====
const PACKAGES: Package[] = [
  {
    id: '1', name: 'Bali Paradise Escape', location: 'Bali', country: 'Indonesia',
    price: 45999, originalPrice: 62000, duration: '7 Days / 6 Nights',
    rating: 4.9, reviews: 2341, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    tags: ['beach', 'relaxation', 'luxury', 'tropical'], description: 'Discover the magic of Bali with our curated luxury escape featuring private villas, temple tours, and pristine beaches.',
    included: ['5-Star Hotel', 'Daily Breakfast', 'Airport Transfer', 'Guided Tours', 'Spa Session'],
    highlights: ['Tanah Lot Temple', 'Ubud Rice Terraces', 'Seminyak Beach', 'Kecak Dance Show'],
    category: 'Beach', available: 12, popular: true
  },
  {
    id: '2', name: 'Swiss Alps Adventure', location: 'Interlaken', country: 'Switzerland',
    price: 129999, originalPrice: 155000, duration: '8 Days / 7 Nights',
    rating: 4.8, reviews: 1876, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    tags: ['mountains', 'adventure', 'skiing', 'nature'], description: 'Experience the breathtaking beauty of the Swiss Alps with skiing, paragliding, and luxury chalet stays.',
    included: ['Luxury Chalet', 'Ski Pass', 'Equipment Rental', 'Airport Transfer', 'All Meals'],
    highlights: ['Jungfraujoch', 'Paragliding', 'Lake Thun Cruise', 'Glacier Express'],
    category: 'Adventure', available: 8, popular: true
  },
  {
    id: '3', name: 'Rajasthan Royal Tour', location: 'Jaipur', country: 'India',
    price: 28999, originalPrice: 38000, duration: '6 Days / 5 Nights',
    rating: 4.7, reviews: 3102, image: 'https://images.unsplash.com/photo-1599661046827-dacf86de80b4?w=800&q=80',
    tags: ['culture', 'heritage', 'history', 'india'], description: 'Immerse yourself in the royal heritage of Rajasthan with palace stays, camel safaris, and vibrant culture.',
    included: ['Heritage Hotel', 'Breakfast & Dinner', 'AC Vehicle', 'Guide', 'Camel Safari'],
    highlights: ['Amber Fort', 'City Palace', 'Hawa Mahal', 'Desert Safari'],
    category: 'Cultural', available: 20, popular: true
  },
  {
    id: '4', name: 'Tokyo Tech & Culture', location: 'Tokyo', country: 'Japan',
    price: 89999, originalPrice: 115000, duration: '9 Days / 8 Nights',
    rating: 4.9, reviews: 1654, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    tags: ['culture', 'food', 'technology', 'urban'], description: 'Blend ancient traditions with futuristic innovation in Tokyo - from samurai temples to robot restaurants.',
    included: ['4-Star Hotel', 'JR Pass', 'Breakfast', 'City Tours', 'Tea Ceremony'],
    highlights: ['Mount Fuji', 'Shibuya Crossing', 'Akihabara', 'Tsukiji Market'],
    category: 'Cultural', available: 15, popular: false
  },
  {
    id: '5', name: 'Maldives Luxury Retreat', location: 'Malé', country: 'Maldives',
    price: 189999, originalPrice: 240000, duration: '5 Days / 4 Nights',
    rating: 5.0, reviews: 987, image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80',
    tags: ['luxury', 'beach', 'water villa', 'romantic'], description: 'Overwater bungalows, crystal-clear lagoons, and world-class diving in the most exclusive island paradise.',
    included: ['Overwater Villa', 'All-Inclusive', 'Seaplane Transfer', 'Diving', 'Sunset Cruise'],
    highlights: ['Overwater Villa', 'Coral Reef Diving', 'Private Beach', 'Spa Treatments'],
    category: 'Luxury', available: 5, popular: true
  },
  {
    id: '6', name: 'Amazon Jungle Trek', location: 'Manaus', country: 'Brazil',
    price: 72999, originalPrice: 95000, duration: '7 Days / 6 Nights',
    rating: 4.6, reviews: 743, image: 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=800&q=80',
    tags: ['adventure', 'nature', 'wildlife', 'trek'], description: 'Venture deep into the Amazon rainforest with expert guides, wildlife spotting, and indigenous village visits.',
    included: ['Eco Lodge', 'All Meals', 'Guided Trek', 'Boat Tours', 'Wildlife Binoculars'],
    highlights: ['Amazon River', 'Pink Dolphins', 'Piranha Fishing', 'Tribal Village'],
    category: 'Adventure', available: 10, popular: false
  },
  {
    id: '7', name: 'Santorini Sunset Dream', location: 'Oia', country: 'Greece',
    price: 98999, originalPrice: 125000, duration: '6 Days / 5 Nights',
    rating: 4.8, reviews: 2198, image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80',
    tags: ['romantic', 'beach', 'luxury', 'scenic'], description: 'Whitewashed villas, volcanic beaches, and legendary sunsets in the most romantic island in the world.',
    included: ['Cliffside Hotel', 'Breakfast', 'Wine Tasting', 'Boat Tour', 'Sunset Dinner'],
    highlights: ['Oia Sunset', 'Black Sand Beach', 'Akrotiri Ruins', 'Wine Tour'],
    category: 'Beach', available: 7, popular: true
  },
  {
    id: '8', name: 'Safari Kenya Expedition', location: 'Nairobi', country: 'Kenya',
    price: 155000, originalPrice: 185000, duration: '8 Days / 7 Nights',
    rating: 4.9, reviews: 1123, image: 'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?w=800&q=80',
    tags: ['safari', 'wildlife', 'nature', 'adventure'], description: 'Witness the Great Migration and encounter the Big Five in their natural habitat across vast Kenyan savannahs.',
    included: ['Safari Lodge', 'All-Inclusive', 'Game Drives', 'Flying Safari', 'Masai Village'],
    highlights: ['Masai Mara', 'Great Migration', 'Big Five Spotting', 'Hot Air Balloon'],
    category: 'Adventure', available: 6, popular: false
  },
];

const DEMO_USER: User = {
  id: 'u1', name: 'Adhya Sharma', email: 'adhya@smarttravel.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=adhya',
  role: 'user', joinDate: '2024-01-15', bookings: 3
};

const DEMO_BOOKINGS: Booking[] = [
  {
    id: 'b1', packageId: '1', packageName: 'Bali Paradise Escape', location: 'Bali, Indonesia',
    date: '2025-06-15', travelers: 2, totalPrice: 91998, status: 'confirmed',
    userId: 'u1', createdAt: '2025-04-10', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80'
  },
  {
    id: 'b2', packageId: '3', packageName: 'Rajasthan Royal Tour', location: 'Jaipur, India',
    date: '2025-07-20', travelers: 4, totalPrice: 115996, status: 'pending',
    userId: 'u1', createdAt: '2025-04-18', image: 'https://images.unsplash.com/photo-1599661046827-dacf86de80b4?w=400&q=80'
  },
];

// ===== STORE =====
export const useTravelStore = create<TravelStore>((set, get) => ({
  user: DEMO_USER,
  isLoggedIn: true,
  showLoginModal: false,
  showRegisterModal: false,
  packages: PACKAGES,
  filteredPackages: PACKAGES,
  searchQuery: '',
  selectedCategory: 'All',
  priceRange: [0, 250000],
  sortBy: 'popular',
  selectedPackage: null,
  showBookingModal: false,
  bookings: DEMO_BOOKINGS,
  cart: [],
  toasts: [],
  isLoading: false,
  activePage: 'home',
  showAIPanel: false,
  aiQuery: '',
  aiResults: [],
  aiLoading: false,

  login: (user) => set({ user, isLoggedIn: true, showLoginModal: false }),
  logout: () => set({ user: null, isLoggedIn: false }),
  setShowLoginModal: (v) => set({ showLoginModal: v }),
  setShowRegisterModal: (v) => set({ showRegisterModal: v }),
  setSearchQuery: (q) => { set({ searchQuery: q }); get().filterPackages(); },
  setSelectedCategory: (c) => { set({ selectedCategory: c }); get().filterPackages(); },
  setPriceRange: (r) => { set({ priceRange: r }); get().filterPackages(); },
  setSortBy: (s) => { set({ sortBy: s }); get().filterPackages(); },

  filterPackages: () => {
    const { packages, searchQuery, selectedCategory, priceRange, sortBy } = get();
    let filtered = packages.filter(p => {
      const matchSearch = searchQuery === '' ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      return matchSearch && matchCategory && matchPrice;
    });
    if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'popular') filtered.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
    set({ filteredPackages: filtered });
  },

  selectPackage: (p) => set({ selectedPackage: p }),
  setShowBookingModal: (v) => set({ showBookingModal: v }),

  addBooking: (b) => {
    set(state => ({ bookings: [b, ...state.bookings] }));
    get().addToast({ type: 'success', message: `🎉 Booking confirmed for ${b.packageName}!` });
  },

  cancelBooking: (id) => {
    set(state => ({
      bookings: state.bookings.map(b => b.id === id ? { ...b, status: 'cancelled' as const } : b)
    }));
    get().addToast({ type: 'info', message: 'Booking cancelled successfully.' });
  },

  addToast: ({ type, message }) => {
    const id = Math.random().toString(36).slice(2);
    set(state => ({ toasts: [...state.toasts, { id, type, message }] }));
    setTimeout(() => get().removeToast(id), 4000);
  },

  removeToast: (id) => set(state => ({ toasts: state.toasts.filter(t => t.id !== id) })),

  setActivePage: (p) => set({ activePage: p }),
  setShowAIPanel: (v) => set({ showAIPanel: v }),
  setAiQuery: (q) => set({ aiQuery: q }),

  runAISearch: (budget, interests) => {
    set({ aiLoading: true });
    setTimeout(() => {
      const { packages } = get();
      const results = packages.filter(p =>
        p.price <= budget &&
        (interests.length === 0 || p.tags.some(t => interests.includes(t)) || interests.some(i => p.category.toLowerCase().includes(i.toLowerCase())))
      ).sort((a, b) => b.rating - a.rating);
      set({ aiResults: results, aiLoading: false });
    }, 1800);
  },
}));
