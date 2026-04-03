import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, ShoppingBag, Minus, Plus, X, ArrowRight } from 'lucide-react';
import { Contact } from '../components/Contact';
import { useCart } from '../context/CartContext';

export const Cart: React.FC = () => {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  const subtotal = cartItems.reduce((acc, item) => acc + (item.finalPrice * item.quantity), 0);
  const tax = subtotal * 0.05; // 5% tax
  const total = subtotal + tax;

  // Removed local updateQuantity and removeItem methods

  return (
    <div className="bg-[#F4F7F2] min-h-screen pt-32 pb-12 font-sans">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12">
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-serif text-[#0D4008] mb-2">Your Cart</h1>
          <p className="text-[#0D4008]/60 font-medium">You have {cartItems.reduce((acc, item) => acc + item.quantity, 0)} items in your cart.</p>
        </div>

        {cartItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] xl:grid-cols-[1fr_400px] gap-8 md:gap-12 mb-16 md:mb-24">
            {/* Cart Items List */}
            <div className="space-y-6">
              {cartItems.map((item, index) => (
                <div key={index} className="bg-white rounded-[20px] md:rounded-[24px] p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 border border-[#0D4008]/5 shadow-sm relative">
                  {/* Remove Button */}
                  <button 
                    onClick={() => removeFromCart(index)}
                    className="absolute top-4 right-4 text-[#0D4008]/40 hover:text-red-500 transition-colors"
                  >
                    <X size={20} />
                  </button>

                  {/* Image */}
                  <div className="w-20 h-24 sm:w-28 sm:h-32 bg-[#F4F7F2] rounded-xl p-3 sm:p-4 flex items-center justify-center shrink-0 border border-[#0D4008]/5 cursor-pointer" onClick={() => navigate(`/product/${item.id}`)}>
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-contain mix-blend-multiply drop-shadow-md"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 space-y-2">
                    <Link to={`/product/${item.id}`} className="text-xl font-bold text-[#0D4008] hover:text-[#4CAF50] transition-colors leading-tight">
                      {item.name}
                    </Link>
                    <p className="text-sm font-medium text-[#0D4008]/60 uppercase tracking-wider">{item.plan}</p>
                    <div className="text-lg font-bold text-[#0D4008]">₹{item.finalPrice.toFixed(2)}</div>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-4 bg-[#F4F7F2] rounded-full px-2 py-1 border border-[#0D4008]/10 mt-4 sm:mt-0">
                    <button onClick={() => updateQuantity(index, -1)} className="w-8 h-8 rounded-full flex items-center justify-center text-[#0D4008] hover:bg-white hover:shadow-sm transition-all">
                      <Minus size={14} strokeWidth={3} />
                    </button>
                    <span className="w-6 text-center font-bold text-[#0D4008]">{item.quantity}</span>
                    <button onClick={() => updateQuantity(index, 1)} className="w-8 h-8 rounded-full flex items-center justify-center text-[#0D4008] hover:bg-white hover:shadow-sm transition-all">
                      <Plus size={14} strokeWidth={3} />
                    </button>
                  </div>
                  
                  {/* Item Total */}
                  <div className="w-24 text-right font-serif text-2xl text-[#0D4008] hidden sm:block">
                    ₹{(item.finalPrice * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-[24px] md:rounded-[32px] p-6 md:p-8 border border-[#0D4008]/5 shadow-sm h-fit lg:sticky top-28">
              <h2 className="text-2xl font-serif text-[#0D4008] mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-[#0D4008]/80 font-medium">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#0D4008]/80 font-medium">
                  <span>Estimated Shipping</span>
                  <span className="text-[#4CAF50] font-bold">Free</span>
                </div>
                <div className="flex justify-between text-[#0D4008]/80 font-medium">
                  <span>Estimated Tax</span>
                  <span>₹{tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="h-px w-full bg-[#0D4008]/10 mb-6"></div>

              <div className="flex justify-between items-end mb-8">
                <span className="text-lg font-bold text-[#0D4008]">Total</span>
                <span className="text-3xl md:text-4xl font-serif text-[#0D4008]">₹{total.toFixed(2)}</span>
              </div>

              <button className="w-full bg-[#0D4008] text-white font-bold text-lg py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-[#0a3106] transition-colors shadow-[0_10px_20px_rgba(13,64,8,0.2)] mb-4">
                Proceed to Checkout <ArrowRight size={20} />
              </button>

              <div className="flex items-center justify-center gap-2 text-[#0D4008]/60 text-xs font-medium">
                <Lock size={12} />
                Secure Encrypted Checkout
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-[32px] border border-[#0D4008]/5 shadow-sm py-32 flex flex-col items-center justify-center text-center px-4 mb-24">
            <div className="w-24 h-24 bg-[#F4F7F2] rounded-full flex items-center justify-center mb-6 text-[#0D4008]/20">
              <ShoppingBag size={40} />
            </div>
            <h2 className="text-3xl font-serif text-[#0D4008] mb-4">Your cart is currently empty</h2>
            <p className="text-[#0D4008]/60 font-medium mb-8 max-w-md">
              Before proceeding to checkout you must add some products to your shopping cart.
              You will find a lot of interesting products on our shop page.
            </p>
            <Link to="/shop" className="bg-[#0D4008] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#0a3106] transition-colors shadow-lg">
              Return to Shop
            </Link>
          </div>
        )}
      </div>

      {/* Main Contact Section */}
      <Contact />
    </div>
  );
};

export default Cart;
