import React, { useState, useEffect } from 'react';
import { useStore } from '../lib/StoreContext';
import { ShoppingBag, Menu, X, Leaf, Search, Phone, Mail, Instagram, Facebook, Twitter, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { MAIN_MENU } from '../constants';

const Layout = ({ children }: { children?: React.ReactNode }) => {
  const { settings, cart } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isAdmin = location.pathname.includes('/admin');
  const isHome = location.pathname === '/';

  const cartTotal = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Handle scroll for sticky header transition
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Header State Styles
  const headerBaseClass = "w-full transition-all duration-300 z-50";
  const headerStateClass = isHome && !scrolled
    ? "fixed top-0 bg-transparent text-white border-transparent" 
    : "sticky top-0 bg-white text-zinc-900 border-b border-zinc-100 shadow-sm";
    
  // Utility bar logic - Absolute on home/unscrolled to sit nicely at top without pushing content
  const utilityBarClass = isHome && !scrolled
    ? "absolute top-0 left-0 w-full bg-transparent text-white/80 border-white/10 z-[60]"
    : "bg-zinc-50 text-zinc-500 border-zinc-200 relative z-50";

  return (
    <div className="min-h-screen flex flex-col font-sans text-zinc-800 bg-stone-50">
      {/* Announcement Bar - Only show on non-home pages or if scrolled to keep hero clean */}
      {!isAdmin && (!isHome || scrolled) && (
        <div className="bg-primary text-white text-xs py-2 px-4 text-center tracking-wide font-bold uppercase animate-fade-in font-display">
          {settings.announcementText}
        </div>
      )}

      {/* Top Utility Bar */}
      <div className={`hidden lg:flex justify-between items-center px-8 py-2 text-xs font-medium transition-colors duration-300 border-b ${utilityBarClass}`}>
        <div className="flex gap-6">
          <span className="flex items-center gap-1.5"><Phone size={12} className={isHome && !scrolled ? "text-primary-light" : "text-primary"} /> {settings.contactPhone}</span>
          <span className="flex items-center gap-1.5"><Mail size={12} className={isHome && !scrolled ? "text-primary-light" : "text-primary"} /> {settings.contactEmail}</span>
        </div>
        <div className="flex items-center gap-6">
            <span className={isHome && !scrolled ? "text-white/80" : "text-zinc-500"}>Mon-Sat: 10:00 - 19:00</span>
            <div className="flex gap-3">
                <Facebook size={14} className="cursor-pointer hover:text-primary transition-colors" />
                <Twitter size={14} className="cursor-pointer hover:text-primary transition-colors" />
                <Instagram size={14} className="cursor-pointer hover:text-primary transition-colors" />
            </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`${headerBaseClass} ${headerStateClass}`}>
        <div className={`container mx-auto px-4 lg:px-8 flex justify-between items-center gap-8 transition-all duration-500 ${
            isHome && !scrolled ? 'h-40 pt-12' : 'h-20 lg:h-24'
        }`}>
          {/* Logo - Image & Text */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-4 group">
             <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbDPqoO_nknWMjHJ2nAP5xFYivOdlhL9xYlQ&s" 
                alt="Local Kush Dealer" 
                className="h-9 md:h-12 w-auto transition-all duration-300 object-contain rounded-full bg-white"
             />
             <div className="flex flex-col">
                <span className={`font-display font-bold text-xl md:text-2xl uppercase tracking-tighter leading-none transition-colors duration-300 ${
                    isHome && !scrolled ? 'text-white' : 'text-zinc-900'
                }`}>
                    Local Kush
                </span>
                <span className={`font-display font-bold text-sm md:text-base uppercase tracking-[0.3em] leading-none transition-colors duration-300 ${
                    isHome && !scrolled ? 'text-primary' : 'text-primary'
                }`}>
                    Dealer
                </span>
             </div>
          </Link>

          {/* Navigation (Desktop) - Merged into single row */}
          <nav className="hidden lg:flex items-center gap-8">
            {MAIN_MENU.map((item) => (
                <Link 
                key={item.label}
                to={item.path} 
                className={`text-sm font-bold uppercase tracking-wide hover:text-primary transition-all py-2 border-b-2 border-transparent hover:border-primary font-display ${
                    isHome && !scrolled ? 'text-white/90 drop-shadow-sm' : 'text-zinc-700'
                }`}
                >
                {item.label}
                </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4 flex-shrink-0">
            {/* Search Trigger */}
             <button className={`p-2 rounded-full hover:bg-black/5 transition-colors ${isHome && !scrolled ? 'text-white' : 'text-zinc-600'}`}>
                <Search className="w-5 h-5" />
             </button>

             {/* Cart - Now links to Checkout */}
            <Link to="/checkout" className="relative p-2 hover:bg-black/5 rounded-full transition-colors group">
                <ShoppingBag className={`w-5 h-5 group-hover:text-primary transition-colors ${isHome && !scrolled ? 'text-white' : 'text-zinc-800'}`} />
                {cartTotal > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
                    {cartTotal}
                  </span>
                )}
            </Link>

            {/* CTA Button */}
            <Link to="/shop" className={`hidden lg:block px-6 py-2.5 rounded font-bold text-sm tracking-wide transition-all font-display flex items-center justify-center ${
                isHome && !scrolled 
                    ? 'bg-white text-zinc-900 hover:bg-zinc-100 shadow-lg' 
                    : 'bg-primary text-white hover:bg-primary-dark'
            }`}>
                Order Now
            </Link>

            {/* Mobile Menu Toggle */}
            <button 
              className={`lg:hidden p-2 rounded-full ${isHome && !scrolled ? 'text-white hover:bg-white/10' : 'text-zinc-800 hover:bg-zinc-100'}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-white pt-20 overflow-y-auto lg:hidden animate-fade-in">
           <div className="absolute top-4 right-4">
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-zinc-500 hover:text-zinc-900">
                <X size={24} />
              </button>
           </div>
           
           <div className="px-6 py-4 flex flex-col gap-6">
              {/* Mobile Search */}
              <div className="relative">
                 <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="w-full bg-zinc-100 border-none rounded-lg py-3 px-4 pl-10 text-sm focus:ring-1 focus:ring-primary outline-none"
                 />
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
              </div>

              {/* Mobile Main Menu */}
              <div>
                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4 font-display">Menu</h3>
                <div className="flex flex-col gap-2">
                   {MAIN_MENU.map((item) => (
                     <Link 
                      key={item.label} 
                      to={item.path} 
                      className="py-3 font-medium text-zinc-800 hover:text-primary border-b border-zinc-100 font-display text-lg"
                      onClick={() => setIsMobileMenuOpen(false)}
                     >
                       {item.label}
                     </Link>
                   ))}
                </div>
              </div>
           </div>
        </div>
      )}

      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-zinc-900 text-zinc-400 py-16 border-t-4 border-primary">
        <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
               <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbDPqoO_nknWMjHJ2nAP5xFYivOdlhL9xYlQ&s" 
                alt="Local Kush Dealer" 
                className="h-8 w-auto opacity-80 rounded-full bg-white"
              />
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg text-white uppercase tracking-tighter leading-none">
                    Local Kush
                </span>
                <span className="font-display font-bold text-xs text-primary uppercase tracking-[0.3em] leading-none">
                    Dealer
                </span>
             </div>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Canada's premier destination for medical-grade cannabis. We prioritize quality, and safety, and discreet delivery for all our patients.
            </p>
            <div className="flex gap-4">
              <Instagram size={20} className="hover:text-white cursor-pointer transition-colors" />
              <Twitter size={20} className="hover:text-white cursor-pointer transition-colors" />
              <Facebook size={20} className="hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h3 className="text-white font-display text-lg mb-6 tracking-wide">Shop Categories</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-primary transition-colors">Cannabis Flower</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Concentrates</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Edibles</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Vape Pens</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">CBD Oils</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-display text-lg mb-6 tracking-wide">Support</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-primary transition-colors">Track Order</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Shipping Policy</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Returns & Refunds</Link></li>
              <li><Link to="/checkout" className="hover:text-primary transition-colors">How to pay</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="/admin" className="hover:text-primary transition-colors">Admin</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-display text-lg mb-6 tracking-wide">Newsletter</h3>
            <p className="text-sm mb-4">Subscribe to receive exclusive offers and new strain drops.</p>
            <div className="flex">
              <input type="email" placeholder="Your email" className="bg-zinc-800 border-none text-white px-4 py-3 w-full text-sm focus:ring-1 focus:ring-primary outline-none rounded-l-md" />
              <button className="bg-primary hover:bg-primary-dark text-white px-4 py-3 rounded-r-md text-sm font-bold transition-colors font-display tracking-wider">
                JOIN
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-zinc-800 mt-12 pt-8 text-center text-xs text-zinc-500">
          <p>&copy; 2024 Local Kush Dealer. All rights reserved. Must be 19+ to purchase.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;