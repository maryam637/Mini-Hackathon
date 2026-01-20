import React, { useState, useMemo } from "react";
import "./App.css";

// Assets
import image1 from './assets/slider 1.png';
import text1 from './assets/image1.jpg';
import text2 from './assets/image2.jpg';
import text3 from './assets/image3.jpg';
import text4 from './assets/image4.jpg';
import text5 from './assets/image5.jpg';
import text6 from './assets/image6.jpg';
import logo from './assets/chat.jpg';
import logo1 from './assets/product1.jpg';
import logo2 from './assets/product2.jpg';
import logo3 from './assets/product3.jpg';
import logo4 from './assets/product4.jpg';
import logo5 from './assets/product5.jpg';
import logo6 from './assets/product6.jpg';
import logo7 from './assets/product7.jpg';
import logo8 from './assets/product8.jpg';
import logo9 from './assets/product9.jpg';
import logo10 from './assets/product10.jpg';
import logo11 from './assets/product11.jpg';
import logo12 from './assets/product12.jpg';

// --- DATA ---
const CATEGORIES = [
  { name: "Makeup", count: 144, img: text1 },
  { name: "Hair Care", count: 38, img: text2 },
  { name: "Skin Care", count: 318, img: text3 },
  { name: "Body Care", count: 41, img: text4 },
  { name: "Fragrances", count: 87, img: text5 },
  { name: "Gift Boxes", count: 14, img: text6 },
];

const PRODUCTS = [
  { id: 1, name: "CeraVe SkinCare Set", price: 500, img: logo1, rating: 5 },
  { id: 2, name: "Rare Beauty Blush", price: 70, img: logo2, rating: 5 },
  { id: 3, name: "Rhode Lip Tints", price: 100, img: logo3, rating: 4 },
  { id: 4, name: "Rhode Bundle", price: 150, img: logo4, rating: 5 },
  { id: 5, name: "Korean Glow Deal", price: 100, img: logo5, rating: 5 },
  { id: 6, name: "The Ordinary Set", price: 69, img: logo6, rating: 4 },
  { id: 7, name: "YSL Libre Perfume", price: 500, img: logo7, rating: 5 },
  { id: 8, name: "Milk Makeup Jelly", price: 59, img: logo8, rating: 5 },
  { id: 9, name: "Joseon Beauty Trio", price: 200, img: logo9, rating: 5 },
  { id: 10, name: "Brightening Bundle", price: 99, img: logo10, rating: 4 },
  { id: 11, name: "Anua Collection", price: 200, img: logo11, rating: 5 },
  { id: 12, name: "Skin 1004 Complete", price: 899, img: logo12, rating: 5 },
];

const StarRating = ({ count }) => (
  <div className="flex text-rose-400">
    {[...Array(5)].map((_, i) => (
      <span key={i} className="text-lg">{i < count ? "★" : "☆"}</span>
    ))}
  </div>
);

export default function App() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Filter Logic
  const filteredProducts = useMemo(() => 
    PRODUCTS.filter(p => p.name.toLowerCase().includes(search.toLowerCase())), 
  [search]);

  // Cart Logic
  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setIsDrawerOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  };

  const removeItem = (id) => setCart(prev => prev.filter(i => i.id !== id));

  const total = cart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);

  return (
    <div className="min-h-screen bg-[#fffcfc] text-slate-800 font-sans selection:bg-rose-200">
      
      {/* NAVBAR */}
      <nav className="fixed w-full `z-[100]` top-0 bg-white/90 backdrop-blur-lg border-b border-rose-100 px-6 py-2 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <img src={logo} className="h-16 md:h-20 w-auto cursor-pointer" alt="Logo" />
          
          <div className="hidden md:flex flex-1 max-w-lg mx-10 relative">
            <input 
              type="text" 
              placeholder="Search for original beauty..." 
              className="w-full bg-rose-50/50 border border-rose-100 rounded-full px-6 py-2.5 outline-none focus:ring-2 focus:ring-rose-300 transition-all placeholder:text-rose-300"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-8 text-xs font-bold `tracking-[0.1em]` uppercase">
            <a className="hover:text-rose-500 transition cursor-pointer hidden lg:block border-b-2 border-transparent hover:border-rose-500">Shop</a>
            <a className="hover:text-rose-500 transition cursor-pointer hidden lg:block border-b-2 border-transparent hover:border-rose-500">About</a>
            <button onClick={() => setIsDrawerOpen(true)} className="relative group">
              <div className="bg-rose-500 text-white p-3 rounded-full group-hover:bg-rose-600 transition-all shadow-lg shadow-rose-200 group-hover:scale-110">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                </svg>
              </div>
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-slate-800 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="relative w-full `h-[550px]` `md:h-[700px]` mt-20 flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img src={image1} className="w-full h-full object-cover" alt="Premium Beauty" />
          {/* Subtle Pink Overlay */}
          <div className="absolute inset-0 `bg-gradient-to-r` from-rose-100/60 via-transparent to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 w-full">
          <div className="max-w-2xl space-y-6">
            <span className="inline-block text-rose-600 font-bold tracking-[0.4em] uppercase text-sm animate-fade-in">
              Karachi's Gateway to Beauty
            </span>
            <h1 className="text-5xl md:text-8xl font-serif text-slate-900 leading-[1.1]">
              Original <br />
              <span className="text-rose-500 italic">Glow</span> Rituals
            </h1>
            <p className="text-lg text-slate-600 font-medium max-w-md leading-relaxed">
              Experience authentic cosmetics directly imported from the USA and UK. No master copies, just pure luxury.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="bg-rose-500 text-white px-10 py-4 rounded-full font-bold hover:bg-rose-600 transition-all shadow-xl shadow-rose-200 hover:-translate-y-1">
                Shop Collection
              </button>
              <button className="bg-white/80 backdrop-blur-md border border-rose-200 text-rose-600 px-10 py-4 rounded-full font-bold hover:bg-rose-50 transition-all">
                Our Story
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* CATEGORIES */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-2">
          <h2 className="font-serif text-4xl text-slate-900">Curated Categories</h2>
          <p className="text-rose-400 font-medium uppercase tracking-widest text-xs">Essentials for your vanity</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          {CATEGORIES.map((cat, i) => (
            <div key={i} className="flex flex-col items-center group cursor-pointer">
              <div className="w-24 h-24 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-white shadow-2xl group-hover:border-rose-200 transition-all duration-700 p-1 bg-white">
                <img src={cat.img} className="w-full h-full object-cover rounded-full group-hover:scale-110 transition duration-700" alt={cat.name} />
              </div>
              <span className="mt-5 font-bold text-slate-700 group-hover:text-rose-500 transition-colors">{cat.name}</span>
              <span className="text-[10px] text-rose-300 font-bold uppercase tracking-widest mt-1">{cat.count} Items</span>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="bg-rose-50/40 py-24 px-6 border-y border-rose-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-6">
            <div className="text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-serif mb-3">Weekly Best-Sellers</h2>
              <div className="w-24 h-1.5 bg-rose-400 rounded-full mx-auto md:mx-0"></div>
            </div>
            <p className="text-rose-500 font-bold border-b-2 border-rose-200 pb-1 cursor-pointer hover:text-rose-700 transition-all uppercase text-xs tracking-widest">
              Explore All Products
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {filteredProducts.map(product => (
              <div key={product.id} className="bg-white `rounded-[2rem]` p-5 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 group">
                <div className="relative h-72 rounded-3xl overflow-hidden mb-6 bg-rose-50">
                  <img src={product.img} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" alt={product.name} />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all"></div>
                  <button onClick={() => addToCart(product)} className="absolute bottom-4 right-4 bg-white text-rose-500 p-4 rounded-2xl shadow-xl hover:bg-rose-500 hover:text-white transition-all transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
                  </button>
                </div>
                <StarRating count={product.rating} />
                <h3 className="text-lg font-bold mt-3 mb-1 text-slate-800 group-hover:text-rose-600 transition-colors">{product.name}</h3>
                <p className="text-2xl font-serif text-rose-500">${product.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-serif text-center mb-16">Ritual Assistance</h2>
        <div className="space-y-6">
          {[
            { q: "Are the products authentic?", a: "100% Guaranteed. We import directly from official retailers and factory leftovers in the USA and UK. No master copies or replicas." },
            { q: "What is your delivery timeframe?", a: "Standard shipping takes 2-4 business days. Karachi orders are often delivered within 24-48 hours." },
            { q: "Do you offer returns?", a: "Yes, we offer a hassle-free return within 7 days for unopened items or damaged deliveries." }
          ].map((faq, i) => (
            <details key={i} className="group border border-rose-100 rounded-3xl p-8 bg-white cursor-pointer transition-all hover:border-rose-300">
              <summary className="font-bold text-xl flex justify-between items-center list-none text-slate-700">
                {faq.q}
                <span className="text-rose-400 group-open:rotate-180 transition-transform duration-300">▾</span>
              </summary>
              <p className="mt-5 text-slate-500 leading-relaxed font-medium">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-white pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="space-y-8">
            <img src={logo} className="h-14 brightness-200" alt="Logo" />
            <p className="text-slate-400 leading-relaxed italic font-serif text-lg">"Elevating vanity tables across Pakistan with authentic global beauty."</p>
          </div>
          <div>
            <h4 className="font-bold mb-8 text-rose-400 tracking-[0.2em] uppercase text-xs">Navigation</h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li className="hover:text-rose-400 cursor-pointer transition">Skin Care Rituals</li>
              <li className="hover:text-rose-400 cursor-pointer transition">Makeup Must-haves</li>
              <li className="hover:text-rose-400 cursor-pointer transition">New Arrivals</li>
              <li className="hover:text-rose-400 cursor-pointer transition">Fragrance Hall</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-8 text-rose-400 tracking-[0.2em] uppercase text-xs">Information</h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li className="hover:text-rose-400 cursor-pointer transition">Shipping Policy</li>
              <li className="hover:text-rose-400 cursor-pointer transition">Privacy Promise</li>
              <li className="hover:text-rose-400 cursor-pointer transition">Contact Us</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-8 text-rose-400 tracking-[0.2em] uppercase text-xs">Join the Glow</h4>
            <p className="text-sm text-slate-400 mb-6">Subscribe for exclusive drops and beauty tips.</p>
            <div className="flex bg-slate-900 border border-slate-800 rounded-2xl p-1.5 overflow-hidden">
                <input type="text" placeholder="Email Address" className="bg-transparent border-none outline-none px-4 py-2 text-sm flex-1 text-white" />
                <button className="bg-rose-500 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-rose-600 transition">Join</button>
            </div>
          </div>
        </div>
        <div className="text-center mt-24 pt-8 border-t border-slate-900 text-slate-600 text-[10px] tracking-[0.2em] uppercase font-bold">
          © 2025 Allure By Leena. Curated with Love.
        </div>
      </footer>

      {/* CART DRAWER */}
      <div className={`fixed inset-0 z-[200] transition-all duration-500 ${isDrawerOpen ? "visible" : "invisible"}`}>
        <div className={`absolute inset-0 bg-slate-950/60 backdrop-blur-md transition-opacity duration-500 ${isDrawerOpen ? "opacity-100" : "opacity-0"}`} onClick={() => setIsDrawerOpen(false)} />
        <div className={`absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-[0_0_50px_rgba(0,0,0,0.1)] transition-transform duration-700 ease-out flex flex-col ${isDrawerOpen ? "translate-x-0" : "translate-x-full"}`}>
          
          <div className="p-8 border-b border-rose-50 flex justify-between items-center bg-rose-50/30">
            <h2 className="text-2xl font-serif text-slate-800">Shopping Bag</h2>
            <button onClick={() => setIsDrawerOpen(false)} className="text-slate-400 hover:text-rose-500 transition-all text-4xl leading-none">&times;</button>
          </div>

          <div className="`flex-grow` overflow-y-auto p-8 space-y-8">
            {cart.length === 0 ? (
              <div className="text-center py-20 space-y-4">
                <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto">
                  <svg className="w-8 h-8 text-rose-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                </div>
                <p className="text-slate-400 italic font-medium">Your bag is currently empty.</p>
                <button onClick={() => setIsDrawerOpen(false)} className="text-rose-500 font-bold text-sm uppercase tracking-widest border-b-2 border-rose-500 pb-1">Start Shopping</button>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.id} className="flex gap-6 items-center group">
                  <div className="w-24 h-28 bg-rose-50 rounded-2xl overflow-hidden shrink-0">
                    <img src={item.img} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <h4 className="font-bold text-slate-800 leading-tight">{item.name}</h4>
                    <p className="text-rose-500 font-serif text-lg">${item.price}</p>
                    <div className="flex items-center gap-4 pt-2">
                      <div className="flex items-center bg-rose-50 rounded-full p-1 border border-rose-100">
                        <button onClick={() => updateQty(item.id, -1)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white transition">-</button>
                        <span className="w-8 text-center font-bold text-sm">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white transition">+</button>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-rose-200 hover:text-rose-500 transition-colors p-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd"/></svg>
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="p-8 bg-rose-50/30 border-t border-rose-100 space-y-6">
            <div className="flex justify-between items-center">
              <span className="font-serif text-xl text-slate-700">Subtotal</span>
              <span className="text-3xl font-bold text-rose-600">${total}</span>
            </div>
            <button className="w-full bg-rose-500 text-white py-5 `rounded-[1.5rem]` font-bold shadow-2xl shadow-rose-200 hover:bg-rose-600 transition-all hover:-translate-y-1 active:scale-95 uppercase tracking-widest text-sm">
              Complete Checkout
            </button>
            <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
              Secure Checkout • 2-4 Day Delivery
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}