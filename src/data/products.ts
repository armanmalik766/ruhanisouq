export interface ProductVariant {
  label: string;
  price: number;
}

export interface ProductDetailsType {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  gallery: string[];
  videoUrls?: string[];
  rating: number;
  reviews: number;
  description: string[];
  benefits?: string[];
  ingredients?: string;
  howToUse?: string[];
  variants?: ProductVariant[];
}

import shampooImg from '../shampoo.webp';
import talbinaImg from '../talbina.webp';
import soapImg from '../soap.webp';
import kalonjiImg from '../kalonji.webp';

import talbina2 from '../talbina2.jpeg';
import talbina3 from '../talbina3.jpeg';
import shampoo2 from '../shampoo2.jpeg';
import shampoo3 from '../shampoo3.jpeg';
import shampoo4 from '../shampoo4.jpeg';
import soap2 from '../soap2.jpeg';
import soap3 from '../soap3.jpeg';
import soap4 from '../soap4.jpeg';

export const productsList: ProductDetailsType[] = [
  {
    id: '1',
    name: 'Ruhani Talbina – Sunnah Healthy & Tasty Breakfast',
    price: 340,
    originalPrice: 399,
    image: talbinaImg,
    gallery: [talbinaImg, talbina2, talbina3],
    videoUrls: [
      'https://www.youtube.com/embed/MlE_gocKF58',
      'https://www.youtube.com/embed/pMtGr-1BKso',
    ],
    rating: 4.9,
    reviews: 856,
    description: [
      'Ruhani Talbina – Sunnah-Inspired Nourishment. A wholesome and nourishing blend made from finely ground barley, inspired by the timeless Sunnah.',
      'Known for its light texture and comforting nature, it is an ideal choice for those seeking a healthy and balanced lifestyle.',
      'Carefully crafted with quality ingredients, Ruhani Talbina supports daily wellness while offering a naturally satisfying taste.',
      'Whether consumed as a warm breakfast or a light evening meal, it provides gentle nourishment that is easy to digest and suitable for all age groups.',
      'A perfect combination of tradition and nutrition, bringing both taste and wellness to your daily routine.'
    ],
    variants: [
      { label: '250g', price: 340 },
      { label: '500g', price: 650 },
      { label: '1kg', price: 1200 },
    ],
    howToUse: [
      'Take 2 tablespoons',
      'Add to milk or water',
      'Cook 5–7 minutes',
      'Add honey or dates',
      'Serve warm'
    ],
    benefits: [
      'Supports digestion: Rich in dietary fiber',
      'Boosts immunity',
      'Calms the mind',
      'Energy-packed',
      'Natural remedy'
    ],
    ingredients: 'Barley, oats fibre, Badam, kesar, pista, dates, akhroat, melon seed, pumpkin seed, watermelon seed, cucumber seed'
  },
  {
    id: '2',
    name: 'Ruhani Golden Shampoo – Hair Growth Formula',
    price: 399,
    originalPrice: 499,
    image: shampooImg,
    gallery: [shampooImg, shampoo2, shampoo3, shampoo4],
    videoUrls: [
      'https://www.youtube.com/embed/8uMJ3udSFWQ',
      'https://www.youtube.com/embed/XyL0XCtb-mg',
    ],
    rating: 4.8,
    reviews: 1240,
    description: [
      'Golden Shampoo infused with Amla, Reetha, Shikakai, Bhringraj, Rosemary Leaves, Aloevera, Hibiscus Flower, Fenugreek Seeds, Rice extracts, Flaxseeds, Neem leaves, Curry leaves, Vegetable Glycerine, Vitamin E oil, Nagarmotha, Jatamansi, Lemon, Lemon leaves and more.'
    ],
    benefits: [
      'Reduces hairfall',
      'Increases hair growth',
      'Prevents premature greying of hair',
      'Improves hair texture',
      'Gentle for your hair and scalp'
    ],
    ingredients: 'Amla, Reetha, Shikakai, Bhringraj, Rosemary Leaves, Aloevera, Hibiscus Flower, Fenugreek Seeds, Rice extracts, Flaxseeds, Neem leaves, Curry leaves, Vegetable Glycerine, Vitamin E oil, Nagarmotha, Jatamansi, Lemon, Lemon leaves'
  },
  {
    id: '3',
    name: 'Ruhani Golden Soap – Natural Care (Pack of 3)',
    price: 420,
    originalPrice: 499,
    image: soapImg,
    gallery: [soapImg, soap2, soap3, soap4],
    rating: 4.7,
    reviews: 2130,
    description: [
      'Ruhani Golden Herbal Soap helps remove tan and makes your skin look bright and fresh.',
      'Gently cleans your skin while keeping it soft and moisturized.',
      'With regular use, it helps improve your skin tone and gives you a natural glow without making your skin dry.'
    ],
    benefits: [
      'Removes tan and dark spots',
      'Brightens and evens skin tone',
      'Keeps skin soft and moisturized',
      'Gives a natural glow',
      'Gentle on all skin types'
    ]
  },
  {
    id: '4',
    name: "Sunnah's Black Seeds (Kalonji)",
    price: 200,
    originalPrice: 500,
    image: kalonjiImg,
    gallery: [kalonjiImg],
    videoUrls: [
      'https://www.youtube.com/embed/Cv2onSs7kC8',
    ],
    rating: 4.9,
    reviews: 3420,
    description: [
      'Discover the timeless benefits of Kalonji (Black Seeds), a treasure from the Sunnah.',
      'Sourced carefully and packed with purity, these tiny black seeds are a powerhouse of nutrition and traditional wellness benefits.'
    ],
    benefits: [
      'Boosts immunity',
      'Improves digestion',
      'Promotes healthy skin & hair',
      'Supports heart health',
      'Natural pain reliever',
      'Helps in weight management'
    ]
  }
];

export const getProductById = (id: string | undefined): ProductDetailsType | undefined => {
  if (!id) return undefined;
  return productsList.find((p) => p.id === id);
};
