import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Check, RefreshCw, Banknote, Truck, Shield, Play } from 'lucide-react';
import { Contact } from '../components/Contact';
import { ProductCard } from '../components/BestSellers';
import { getProductById, productsList } from '../data/products';
import { useCart } from '../context/CartContext';

// Customer Reviews
const reviews = [
  {
    id: 1,
    name: 'Fatima Zahra',
    date: 'March 15, 2026',
    rating: 5,
    text: 'MashaAllah, this product is amazing! I have been using Ruhani Talbina every morning and it keeps me energized throughout the day. It feels so good to follow the Sunnah in my daily routine. Highly recommended for every Muslim household. JazakAllah Khair to the Ruhani Souq team!',
  },
  {
    id: 2,
    name: 'Ahmed Raza',
    date: 'February 28, 2026',
    rating: 5,
    text: 'SubhanAllah, the quality is outstanding! I ordered the Golden Shampoo and my hair fall has reduced significantly within just 2 weeks. All natural ingredients, no chemicals — exactly what we need. Barakallahu feekum!',
  },
  {
    id: 3,
    name: 'Ayesha Siddiqui',
    date: 'March 2, 2026',
    rating: 5,
    text: 'MashaAllah, truly a Sunnah-inspired brand! The Talbina tastes wonderful and my whole family loves it. Even my kids ask for it every morning. May Allah bless this brand.',
  },
  {
    id: 4,
    name: 'Mohammad Irfan',
    date: 'January 20, 2026',
    rating: 5,
    text: 'Alhamdulillah, finally found a brand that focuses on Sunnah products with genuine quality. The Golden Soap gives such a natural glow — my skin feels so fresh and clean. Will definitely order again InShaAllah.',
  },
  {
    id: 5,
    name: 'Zainab Khan',
    date: 'March 10, 2026',
    rating: 5,
    text: 'MashaAllah, what a beautiful initiative! The Black Seeds (Kalonji) are of premium quality. The Prophet (PBUH) said it is a cure for everything except death, and truly the benefits are amazing. JazakAllah for making these easily available.',
  },
  {
    id: 6,
    name: 'Usman Ali',
    date: 'February 5, 2026',
    rating: 4,
    text: 'Very good products Alhamdulillah. The packaging is neat and delivery was fast. The Talbina is very filling and nutritious. Only wish they had more Sunnah food options — InShaAllah in the future!',
  },
];

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = getProductById(id);
  
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedImage(0);
    setSelectedVariant(0);
  }, [id]);

  if (!product) {
    return <div className="min-h-screen flex text-2xl items-center justify-center font-serif text-[#0D4008]">Product not found</div>;
  }

  const oneTimePrice = product.variants ? product.variants[selectedVariant].price : product.price;

  const handleAddToCart = () => {
    const variantLabel = product.variants ? product.variants[selectedVariant].label : '';
    addToCart({
      ...product,
      quantity: 1,
      plan: variantLabel ? `${variantLabel}` : 'One Time Purchase',
      finalPrice: oneTimePrice
    });
    navigate('/cart');
  };

  return (
    <div className="bg-[#F4F7F2] min-h-screen pt-24 pb-12">
      {/* Breadcrumbs */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-8">
        <p className="text-[#4CAF50] text-sm font-medium">
          <Link to="/" className="hover:underline opacity-80">Home</Link> <span className="opacity-50 mx-2">&gt;</span> <span>{product.name}</span>
        </p>
      </div>

      {/* Product Main Section */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-20 mb-16 md:mb-24">
        {/* Left: Images */}
        <div className="space-y-6">
          {/* Main Image / Video */}
          <div className="rounded-[24px] md:rounded-[32px] overflow-hidden border border-[#0D4008]/5 relative bg-white/50 flex items-center justify-center lg:max-h-[550px]">
            {product.videoUrls && selectedImage >= product.gallery.length ? (
              <div className="w-full h-full aspect-square sm:aspect-[4/5] lg:aspect-auto lg:h-[550px] bg-black flex justify-center">
                <iframe
                  src={product.videoUrls[selectedImage - product.gallery.length]}
                  className="w-full h-full max-w-[400px]"
                  frameBorder="0"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  title="Product Video"
                />
              </div>
            ) : (
              <img
                src={product.gallery[selectedImage]}
                alt={product.name}
                className="w-full h-auto lg:max-h-[550px] object-contain p-4"
              />
            )}
          </div>
          {/* Thumbnails */}
          <div className="flex items-center gap-4 relative px-8">
            <button
              onClick={() => {
                const total = product.gallery.length + (product.videoUrls ? product.videoUrls.length : 0);
                setSelectedImage((prev) => prev > 0 ? prev - 1 : total - 1);
              }}
              className="absolute left-0 text-[#0D4008]/30 hover:text-[#0D4008] transition-colors z-10"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex flex-1 gap-4 overflow-x-auto snap-x hide-scrollbar justify-center">
              {product.gallery.map((img, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 shrink-0 rounded-2xl cursor-pointer transition-all snap-start p-2 ${
                    selectedImage === i
                      ? 'border-2 border-[#0D4008] bg-[#EAF5E8] shadow-md'
                      : 'border-2 border-transparent bg-white/50 hover:border-[#0D4008]/30'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} ${i + 1}`}
                    className="w-full h-full object-contain"
                  />
                </div>
              ))}
              {/* Video Thumbnails */}
              {product.videoUrls && product.videoUrls.map((_, vi) => (
                <div
                  key={`video-${vi}`}
                  onClick={() => setSelectedImage(product.gallery.length + vi)}
                  className={`w-20 h-20 shrink-0 rounded-2xl cursor-pointer transition-all snap-start flex items-center justify-center ${
                    selectedImage === product.gallery.length + vi
                      ? 'border-2 border-[#0D4008] bg-[#EAF5E8] shadow-md'
                      : 'border-2 border-transparent bg-white/50 hover:border-[#0D4008]/30'
                  }`}
                >
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-8 h-8 rounded-full bg-[#0D4008] flex items-center justify-center">
                      <Play size={14} className="text-white ml-0.5" fill="white" />
                    </div>
                    <span className="text-[9px] font-semibold text-[#0D4008]/60">Video {vi + 1}</span>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                const total = product.gallery.length + (product.videoUrls ? product.videoUrls.length : 0);
                setSelectedImage((prev) => prev < total - 1 ? prev + 1 : 0);
              }}
              className="absolute right-0 text-[#0D4008]/30 hover:text-[#0D4008] transition-colors z-10"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="space-y-5">
          <span className="bg-[#98B098] text-white px-3 py-1 text-[10px] sm:text-xs font-bold uppercase rounded">Best Seller</span>
          
          <h1 className="text-3xl lg:text-4xl font-serif text-[#0D4008] leading-[1.15]">
            {product.name}
          </h1>

          {/* Price */}
          <div className="flex items-baseline gap-3 py-1">
            <span className="text-2xl sm:text-3xl font-sans font-bold text-[#0D4008] leading-none">₹{oneTimePrice}</span>
            <span className="text-lg text-[#0D4008]/50 line-through font-medium mb-1">₹{product.originalPrice}</span>
          </div>

          {/* Rating Widget */}
          <div className="inline-flex items-center gap-2 sm:gap-3 bg-[#EAF0E8] border border-[#0D4008]/10 rounded-lg px-3 sm:px-4 py-2 flex-wrap">
            <span className="font-bold text-[#0D4008] text-lg">{product.rating}</span>
            <div className="flex gap-0.5 text-[#00853E]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "transparent"} strokeWidth={i < Math.floor(product.rating) ? 0 : 2} className={i >= Math.floor(product.rating) ? "text-gray-400" : ""} />
              ))}
            </div>
            <span className="text-[#0D4008]/70 text-sm font-medium">{(product.reviews).toLocaleString()} reviews</span>
          </div>

          {/* Variant Selector - Card Style */}
          {product.variants && product.variants.length > 0 && (
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0D4008]/60">Option: <span className="text-[#0D4008] normal-case tracking-normal text-sm">{product.variants[selectedVariant].label}</span></span>
              <div className="flex gap-3 sm:gap-4 flex-wrap">
                {product.variants.map((variant, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedVariant(i)}
                    className={`flex flex-col rounded-xl border-2 overflow-hidden transition-all w-[110px] sm:w-[120px] hover:shadow-md ${
                      selectedVariant === i
                        ? 'border-[#0D4008] shadow-md ring-1 ring-[#0D4008] bg-white'
                        : 'border-[#0D4008]/10 hover:border-[#0D4008]/30 bg-white'
                    }`}
                  >
                    <div className="w-full aspect-square flex items-center justify-center p-2 border-b border-[#0D4008]/5">
                      <img src={product.image} alt={variant.label} className="w-full h-full object-contain" />
                    </div>
                    <div className="w-full px-2 py-3 text-center flex flex-col justify-between flex-1">
                      <span className="text-[11px] sm:text-xs font-semibold text-[#0D4008] block leading-tight mb-2 min-h-[28px]">{variant.label}</span>
                      <div>
                        <span className="text-[15px] sm:text-base font-bold text-[#0D4008] block leading-none">₹{variant.price}</span>
                        <span className="text-[11px] text-[#0D4008]/40 line-through font-medium mt-1 block">₹{Math.round(variant.price * 1.3)}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add to Cart */}
          <div className="space-y-4 pt-4">
            <button
              onClick={handleAddToCart}
              className="w-full bg-[#0D4008] text-white font-bold py-4 rounded-xl hover:bg-[#0a3106] transition-colors shadow-xl"
            >
              Add to cart
            </button>
            {/* <p className="text-[11px] text-center text-[#0D4008]/60">
              Pay over time for orders over ₹1500 with <span className="text-[#5A31F4] font-bold">shop Pay</span> <span className="underline cursor-pointer">Learn more</span>
            </p> */}
          </div>

          {/* Trust Badges */}
          <div className="bg-[#0D4008] rounded-2xl p-5 mt-2">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: RefreshCw, label: "Easy Returns" },
                { icon: Banknote, label: "COD Available" },
                { icon: Truck, label: "Fast Delivery" },
                { icon: Shield, label: "100% Authentic" },
              ].map((badge, i) => (
                <div key={i} className="flex flex-col items-center gap-2 text-center">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-md">
                    <badge.icon size={20} className="text-[#2A1506]" />
                  </div>
                  <span className="text-white/90 text-xs font-semibold">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>


        </div>
      </div>

      {/* Product Details - Full Width */}
      <section className="bg-white/50 border-y border-[#0D4008]/5 py-12 md:py-16 mb-16 md:mb-24 px-4 sm:px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto space-y-12 lg:space-y-16">
          
          {/* Description */}
          <div className="space-y-4 text-[15px] sm:text-base text-[#0D4008]/80 leading-relaxed">
            <h3 className="text-2xl sm:text-3xl font-serif text-[#0D4008] border-b border-[#0D4008]/10 pb-4 mb-8">
              Description
            </h3>
            <ul className="list-disc pl-5 space-y-3 marker:text-[#0D4008]/50">
              {product.description.map((desc, i) => (
                <li key={i}>{desc}</li>
              ))}
            </ul>
          </div>

          {/* Key Benefits */}
          {product.benefits && product.benefits.length > 0 && (
            <div className="space-y-4 text-[15px] sm:text-base text-[#0D4008]/80 leading-relaxed">
              <h3 className="text-2xl sm:text-3xl font-serif text-[#0D4008] border-b border-[#0D4008]/10 pb-4 mb-8">
                Key Benefits
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {product.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-3 bg-[#EAF5E8]/80 hover:bg-[#EAF5E8] transition-colors rounded-xl px-4 py-3 border border-[#0D4008]/5">
                    <Check size={18} className="text-[#4CAF50] mt-0.5 shrink-0" />
                    <span className="font-medium text-[#0D4008]/90">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Ingredients & How to Use (Stacked) */}
          {/* Ingredients */}
          {product.ingredients && (
            <div className="space-y-4 text-[15px] sm:text-base text-[#0D4008]/80 leading-relaxed">
              <h3 className="text-2xl sm:text-3xl font-serif text-[#0D4008] border-b border-[#0D4008]/10 pb-4 mb-8">
                Ingredients
              </h3>
              <p className="bg-white shadow-sm rounded-xl px-5 py-4 leading-relaxed border border-[#0D4008]/5">{product.ingredients}</p>
            </div>
          )}

          {/* How to Use */}
          {product.howToUse && product.howToUse.length > 0 && (
            <div className="space-y-4 text-[15px] sm:text-base text-[#0D4008]/80 leading-relaxed">
              <h3 className="text-2xl sm:text-3xl font-serif text-[#0D4008] border-b border-[#0D4008]/10 pb-4 mb-8">
                How to Use
              </h3>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-6 mt-2">
                {product.howToUse.map((step, i) => (
                  <div key={i} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-[#0D4008]/5 flex flex-col items-center text-center group w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
                    <div className="w-12 h-12 rounded-full bg-[#EAF5E8] text-[#0D4008] font-bold text-lg flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#0D4008] group-hover:text-white transition-all shadow-sm">
                      {i + 1}
                    </div>
                    <span className="font-medium text-[#0D4008]/90 leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Reviews Section */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 mb-16 md:mb-24">
        <h2 className="text-3xl sm:text-[42px] font-serif text-[#0D4008] text-center mb-8 md:mb-10 leading-none">Customer Reviews</h2>
        
        {/* Total Widget */}
        <div className="bg-[#EAF0E8] border border-[#0D4008]/5 rounded-2xl p-4 sm:p-6 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#0D4008] text-xl">{product.rating}</span>
                <div className="flex text-[#00853E]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "currentColor" : "transparent"} strokeWidth={i < Math.floor(product.rating) ? 0 : 2} className={i >= Math.floor(product.rating) ? "text-gray-400" : ""} />
                  ))}
                </div>
              </div>
              <span className="text-[#0D4008]/70 font-medium text-sm">{(product.reviews).toLocaleString()} reviews</span>
            </div>
          </div>
        </div>

        {/* Reviews Masonry or Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="bg-[#EAF0E8] rounded-2xl p-6 border border-[#0D4008]/5 break-inside-avoid shadow-sm hover:shadow-md transition-shadow cursor-default">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-[#0D4008]">{review.name}</h4>
                  <span className="text-sm text-[#0D4008]/50">{review.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="flex text-[#e47911]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill={i < review.rating ? "currentColor" : "transparent"} strokeWidth={i < review.rating ? 0 : 2} />
                    ))}
                  </div>
                  <div className="w-4 h-4 rounded-full bg-blue-500 text-white flex items-center justify-center">
                    <Check size={10} strokeWidth={3} />
                  </div>
                </div>
              </div>
              <p className="text-sm text-[#0D4008]/80 leading-relaxed font-medium">
                {review.text}
              </p>
              {review.text.length > 150 && (
                <button className="text-[#4CAF50] font-bold text-sm mt-3 hover:underline">Show more</button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Suggested Products Section */}
      <section className="bg-white/50 py-24 pb-0">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12">
          <h2 className="text-3xl sm:text-[42px] font-serif text-[#0D4008] mb-8 md:mb-12">You might also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productsList.filter(p => p.id !== id).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section at the bottom */}
      <Contact />
    </div>
  );
};

export default ProductDetails;
