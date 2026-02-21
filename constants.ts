
import { AnimationType, FontType, LayoutType } from './types';

export const ANIMATIONS: { label: string; value: AnimationType }[] = [
  { label: 'Fade In', value: 'fade' },
  { label: 'Slide Up', value: 'slide-up' },
  { label: 'Slide Down', value: 'slide-down' },
  { label: 'Zoom In', value: 'zoom' },
  { label: 'Bounce', value: 'bounce' },
];

export const LAYOUTS: { label: string; value: LayoutType; description: string }[] = [
  { label: 'Split', value: 'split', description: 'Image Left' },
  { label: 'Hero', value: 'hero', description: 'Image Top' },
  { label: 'Minimal', value: 'simple', description: 'No Image' },
  { label: 'Banner', value: 'banner', description: 'Wide Bar' },
];

export const SHAPES = [
  { label: 'Sharp', value: 0 },
  { label: 'Soft', value: 8 },
  { label: 'Round', value: 16 },
  { label: 'Pill', value: 24 },
];

export const FONTS: { label: string; value: FontType }[] = [
  { label: 'Modern Sans (Inter)', value: 'Inter' },
  { label: 'Elegant Serif (Playfair)', value: 'Playfair Display' },
  { label: 'Bold Sans (Montserrat)', value: 'Montserrat' },
  { label: 'Clean (Lato)', value: 'Lato' },
  { label: 'Classic (Merriweather)', value: 'Merriweather' },
];

export const PAGE_OPTIONS = [
  { label: 'Entire Site', value: 'all' },
  { label: 'Homepage Only', value: 'home' },
  { label: 'Product Pages (Woo)', value: 'woo_products' },
  { label: 'Cart & Checkout', value: 'cart_checkout' },
];

export const THEMES = [
  { name: 'Classic Blue', bg: '#ffffff', text: '#1e293b', accent: '#3b82f6' },
  { name: 'Dark Mode', bg: '#1f2937', text: '#f3f4f6', accent: '#8b5cf6' },
  { name: 'Elegant Gold', bg: '#ffffff', text: '#1c1917', accent: '#d97706' },
  { name: 'Forest Green', bg: '#f0fdf4', text: '#14532d', accent: '#16a34a' },
  { name: 'Berry Red', bg: '#fff1f2', text: '#881337', accent: '#e11d48' },
];
