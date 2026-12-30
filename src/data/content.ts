import { FaqItem, WhySlide } from '../types';
import { FEATURED_IMAGES } from './products';

export const WHY_SLIDES: WhySlide[] = [
  {
    id: 'house-roast',
    value: '100%',
    label: 'real pours',
    instead: 'instant syrup mixes',
    line: 'Every hot cup starts with bold coffee topped with real brownie, basbosa, and dark chocolate sauce.',
    ground: '#C9421E',
    ink: '#FFF6EA',
    productImage: FEATURED_IMAGES.blackCoffee,
    productAlt: 'Black Fox Black Coffee cup with brownie and chocolate sauce',
  },
  {
    id: 'three-bars',
    value: '3',
    label: 'crafted bars',
    instead: 'a hundred forgettable items',
    line: 'Hot coffee, cold blends, and warm pastries. Each side of the menu built to do one thing properly.',
    ground: '#3A46A3',
    ink: '#FFF6EA',
    productImage: FEATURED_IMAGES.blueSmoothie,
    productAlt: 'Black Fox Blue Smoothie chilled cup',
  },
  {
    id: 'zero-shortcuts',
    value: '0',
    label: 'shortcuts taken',
    instead: 'day-old bakery trays',
    line: 'Cinnamon rolls are glazed to order with white chocolate or rich milked butter so every bite lands warm.',
    ground: '#F07C8E',
    ink: '#3E0E1A',
    productImage: FEATURED_IMAGES.cinaponWhite,
    productAlt: 'Black Fox Cinapon White Chocolate pastry',
  },
  {
    id: 'fresh-layers',
    value: 'All',
    label: 'day craft',
    instead: 'watering down the ice',
    line: 'From morning Black Coffee to late-night Brownie Milk Shakes, every cup leaves the counter rich and cold or piping hot.',
    ground: '#549E52',
    ink: '#0C2E12',
    productImage: FEATURED_IMAGES.sinaponButter,
    productAlt: 'Black Fox Sinapon Butter layered pastry',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-black-fox',
    question: 'What makes Black Fox different from a regular coffee shop?',
    answer:
      'We pair bold specialty pours directly with baked treats in the same cup — real brownie, golden basbosa, and rich chocolate or white chocolate sauces — alongside cold blends and warm laminated cinnamon pastries.',
  },
  {
    id: 'menu-categories',
    question: 'What is on the menu right now?',
    answer:
      'Our menu is split into three focused collections: Hot (Black Coffee and Mix Coffee), Cold (Blue Smoothie and Brownie Milk Shake), and Desserts (Cinapon White Chocolate and Sinapon Butter).',
  },
  {
    id: 'live-pricing',
    question: 'Are the prices and descriptions always up to date?',
    answer:
      'Yes. The storefront reads directly from our live Black Fox menu spreadsheet, so any new item, price change, or ingredient update appears automatically.',
  },
  {
    id: 'best-cold-drink',
    question: 'Which cold drink should I try first?',
    answer:
      'Go for the Blue Smoothie if you want something icy, bright, and raspberry-forward. Pick the Brownie Milk Shake if you want a thick dessert-in-a-cup with basbosa, brownie, and white chocolate.',
  },
  {
    id: 'how-to-serve-pastries',
    question: 'How should I enjoy the cinnamon pastries?',
    answer:
      'Both Cinapon White Chocolate and Sinapon Butter are best enjoyed warm right when they arrive. If saving one for later, warm it briefly for 15–20 seconds so the sauce and milked butter soften again.',
  },
  {
    id: 'ordering',
    question: 'Can I order pickup or delivery directly here?',
    answer:
      'Yes. Click any drink or pastry to add it to your bag, open your order from the top bar, choose Pickup or Delivery, and confirm your order summary right away.',
  },
];
