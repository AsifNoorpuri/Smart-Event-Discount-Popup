
export type AnimationType = 'fade' | 'slide-up' | 'slide-down' | 'zoom' | 'bounce';
export type LayoutType = 'split' | 'hero' | 'simple' | 'banner';
export type FontType = 'Inter' | 'Playfair Display' | 'Montserrat' | 'Lato' | 'Merriweather';

export interface PluginSettings {
  // General
  enabled: boolean;
  eventName: string;
  
  // Design
  layout: LayoutType;
  fontFamily: FontType;
  
  // Content
  headline: string;
  description: string;
  discountPercentage: number;
  couponCode: string;
  buttonText: string;
  disclaimer: string;
  
  // Schedule
  startDate: string;
  endDate: string;
  isEvergreen: boolean;
  
  // Display
  showOnPages: 'all' | 'home' | 'woo_products' | 'cart_checkout';
  delay: number; // seconds
  showOncePerSession: boolean;
  exitIntent: boolean;
  
  // Styling
  backgroundColor: string; // hex
  textColor: string; // hex
  accentColor: string; // hex
  borderRadius: number; // px
  animation: AnimationType;
  glassEffect: boolean;
  showConfetti: boolean;
  
  // Image
  imageUrl: string;
}

export const INITIAL_SETTINGS: PluginSettings = {
  enabled: true,
  eventName: "Flash Sale",
  layout: 'split',
  fontFamily: 'Inter',
  headline: "Huge Savings Inside!",
  description: "Get 50% OFF your entire order when you use our exclusive coupon code. Limited time only!",
  discountPercentage: 50,
  couponCode: "SAVE50",
  buttonText: "Claim Discount",
  disclaimer: "Valid until stocks last. T&Cs apply.",
  startDate: new Date().toISOString().split('T')[0],
  endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  isEvergreen: false,
  showOnPages: 'all',
  delay: 2,
  showOncePerSession: true,
  exitIntent: true,
  backgroundColor: "#ffffff",
  textColor: "#1e293b",
  accentColor: "#6366f1",
  borderRadius: 12,
  animation: 'zoom',
  glassEffect: false,
  showConfetti: false,
  imageUrl: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80"
};
