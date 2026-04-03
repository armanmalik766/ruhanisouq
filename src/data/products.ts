export interface ProductDetailsType {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  rating: number;
  reviews: number;
  description: string[];
}

import shampooImg from '../shampoo.webp';
import talbinaImg from '../talbina.webp';
import soapImg from '../soap.webp';
import kalonjiImg from '../kalonji.webp';

export const productsList: ProductDetailsType[] = [
  {
    id: '1',
    name: 'Ruhani Golden Shampoo – Hair Growth Formula',
    price: 399,
    originalPrice: 499,
    image: shampooImg,
    rating: 4.8,
    reviews: 1240,
    description: [
      'Golden Shampoo : Amla, Reetha, Shikakai Bhringraj, Rosemary Leaves, Aloevera, Hibiscus Flower, Fenugreek Seeds, Rice extracts, Flaxseeds, Neem leaves, Curry leaves, Vegetable Glycerine, Vitamin E oil, Nagarmotha, Jatamansi, Lemon, Lemon leaves etc.',
      'Reduces hairfall and prevents premature greying of hair.',
      'Increases hairgrowth and improves hair texture.',
      'Gentle for your hair and scalp.'
    ]
  },
  {
    id: '2',
    name: 'Ruhani Talbina – Sunnah Healthy & Tasty Breakfast',
    price: 340,
    originalPrice: 399,
    image: talbinaImg,
    rating: 4.9,
    reviews: 856,
    description: [
      'Ruhani Talbina – Sunnah-Inspired Nourishment. A wholesome and nourishing blend made from finely ground barley, inspired by the timeless Sunnah.',
      'Known for its light texture and comforting nature, it is an ideal choice for those seeking a healthy and balanced lifestyle.',
      'Carefully crafted with quality ingredients, Ruhani Talbina supports daily wellness while offering a naturally satisfying taste.',
      'Whether consumed as a warm breakfast or a light evening meal, it provides gentle nourishment that is easy to digest and suitable for all age groups.',
      'A perfect combination of tradition and nutrition, bringing both taste and wellness to your daily routine.'
    ]
  },
  {
    id: '3',
    name: 'Ruhani Golden Soap – Natural Care',
    price: 420,
    originalPrice: 499,
    image: soapImg,
    rating: 4.7,
    reviews: 2130,
    description: [
      'Ruhani Golden Herbal Soap. I help remove tan and make your skin look bright and fresh.',
      'I gently clean your skin while keeping it soft and moisturized.',
      'With regular use, I help improve your skin tone and give you a natural glow without making your skin dry.'
    ]
  },
  {
    id: '4',
    name: "Sunnah's Black Seeds (Kalonji)",
    price: 200,
    originalPrice: 249,
    image: kalonjiImg,
    rating: 4.9,
    reviews: 3420,
    description: [
      'Experience the power of nature with premium-quality Kalonji Seeds, also known as Nigella Seeds.',
      'Sourced carefully and packed with purity, these tiny black seeds are a powerhouse of nutrition and traditional wellness benefits.'
    ]
  }
];

export const getProductById = (id: string | undefined): ProductDetailsType | undefined => {
  if (!id) return undefined;
  return productsList.find((p) => p.id === id);
};
