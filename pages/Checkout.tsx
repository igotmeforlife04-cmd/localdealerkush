import React from 'react';
import { useStore } from '../lib/StoreContext';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, ExternalLink, HelpCircle, AlertCircle, Copy } from 'lucide-react';

const Checkout = () => {
  const { cart } = useStore();
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  const btcWalletAddress = "1KikxCrD2xstzCaZr9iBwHmiWzk5zQNYAW";

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-stone-50">
        <h2 className="text-3xl font-display font-bold mb-4 text-zinc-900">Your Cart is Empty</h2>
        <p className="text-zinc-500 mb-8">Looks like you haven't added any premium greens yet.</p>
        <Link to="/shop" className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-lg font-bold uppercase tracking-widest transition-colors font-display">
            Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 min-h-screen py-12 animate-fade-in">
      <div className="container mx-auto px-4 md:px-8">
        <h1 className="text-4xl font-display font-bold text-zinc-900 mb-8">Secure Checkout</h1>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            
            {/* Left Column: Form & Summary */}
            <div className="lg:w-2/3 space-y-8">
                
                {/* Order Summary */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-100">
                    <h2 className="text-xl font-display font-bold mb-4 border-b border-zinc-100 pb-2">Order Summary</h2>
                    <div className="space-y-4 max-h-60 overflow-y-auto mb-4">
                        {cart.map((item) => (
                            <div key={item.id} className="flex justify-between items-center py-2">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-zinc-100 rounded overflow-hidden">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm text-zinc-900">{item.name}</h4>
                                        <div className="text-xs text-zinc-500">Qty: {item.quantity} x ${item.price.toFixed(2)}</div>
                                    </div>
                                </div>
                                <span className="font-bold text-zinc-900">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-zinc-100 pt-4 space-y-2 text-sm text-zinc-600">
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Shipping</span>
                            <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold text-zinc-900 pt-2 border-t border-zinc-100 mt-2">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Checkout Form */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-100">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-display font-bold">Shipping Details</h2>
                        <Lock size={16} className="text-green-600" />
                    </div>
                    
                    <form className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-zinc-600 mb-1 uppercase">First Name</label>
                                <input type="text" className="w-full bg-zinc-50 border border-zinc-200 rounded p-3 text-sm focus:border-primary outline-none" placeholder="John" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-zinc-600 mb-1 uppercase">Last Name</label>
                                <input type="text" className="w-full bg-zinc-50 border border-zinc-200 rounded p-3 text-sm focus:border-primary outline-none" placeholder="Doe" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-zinc-600 mb-1 uppercase">Email Address</label>
                            <input type="email" className="w-full bg-zinc-50 border border-zinc-200 rounded p-3 text-sm focus:border-primary outline-none" placeholder="john@example.com" />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-zinc-600 mb-1 uppercase">Shipping Address</label>
                            <input type="text" className="w-full bg-zinc-50 border border-zinc-200 rounded p-3 text-sm focus:border-primary outline-none mb-2" placeholder="Street Address" />
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" className="w-full bg-zinc-50 border border-zinc-200 rounded p-3 text-sm focus:border-primary outline-none" placeholder="City" />
                                <input type="text" className="w-full bg-zinc-50 border border-zinc-200 rounded p-3 text-sm focus:border-primary outline-none" placeholder="Postal Code" />
                            </div>
                        </div>
                    </form>
                </div>

                {/* Payment Section - BTC Only */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-100">
                    <h2 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
                        Payment 
                        <span className="bg-orange-100 text-orange-600 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">Bitcoin Only</span>
                    </h2>

                    <div className="bg-zinc-50 p-6 rounded-lg border border-zinc-200 text-center mb-6">
                        <p className="text-sm text-zinc-600 font-bold mb-2 uppercase tracking-wide">Copy this BTC Wallet Address</p>
                        
                        {/* RED BTC ADDRESS */}
                        <div className="bg-white p-4 rounded border-2 border-dashed border-zinc-300 mb-4 break-all group relative cursor-pointer hover:border-primary transition-colors">
                             <span className="text-red-600 font-mono font-bold text-lg select-all">
                                {btcWalletAddress}
                             </span>
                             <div className="absolute inset-0 flex items-center justify-center bg-white/90 opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-xs font-bold text-zinc-900 flex items-center gap-2">Click to Copy <Copy size={12}/></span>
                             </div>
                        </div>
                        
                        <p className="text-xs text-zinc-500 mb-6">
                            Send exactly <span className="font-bold text-zinc-900">${total.toFixed(2)}</span> worth of BTC to the address above. Your order will be processed immediately upon network confirmation.
                        </p>

                        <a 
                            href="https://www.bitpay.com/buy-crypto" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 w-full bg-zinc-900 hover:bg-zinc-800 text-white font-bold uppercase tracking-widest py-4 rounded-lg shadow-lg transition-colors font-display"
                        >
                            Pay Now <ExternalLink size={16} />
                        </a>
                        <p className="text-[10px] text-zinc-400 mt-2">You will be redirected to BitPay to purchase crypto if you don't have a wallet.</p>
                    </div>
                </div>

            </div>

            {/* Right Column: Embedded Tutorial */}
            <aside className="lg:w-1/3">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-100 sticky top-24">
                     <div className="bg-primary/5 p-4 rounded-lg mb-6 border border-primary/10">
                        <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2 text-zinc-900">
                            <HelpCircle size={20} className="text-primary"/> How to Pay
                        </h3>
                        
                        {/* Step 1 */}
                        <div className="flex gap-3 mb-5 relative">
                            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-zinc-900 text-white flex items-center justify-center text-xs font-bold z-10">1</div>
                            {/* Connector Line */}
                            <div className="absolute left-3 top-6 bottom-[-20px] w-0.5 bg-zinc-100 -z-0"></div>
                            
                            <div>
                                <h4 className="text-sm font-bold text-zinc-900">Select Asset</h4>
                                <p className="text-xs text-zinc-500 mt-1 leading-relaxed">Open your wallet/exchange (Coinbase, Cash App, etc.) and select <span className="font-bold text-zinc-700">Bitcoin (BTC)</span>.</p>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="flex gap-3 mb-5 relative">
                             <div className="flex-shrink-0 w-6 h-6 rounded-full bg-zinc-900 text-white flex items-center justify-center text-xs font-bold z-10">2</div>
                             {/* Connector Line */}
                             <div className="absolute left-3 top-6 bottom-[-20px] w-0.5 bg-zinc-100 -z-0"></div>

                            <div>
                                <h4 className="text-sm font-bold text-zinc-900">Uplink Destination</h4>
                                <p className="text-xs text-zinc-500 mt-1 leading-relaxed">Copy the <span className="font-bold text-zinc-700">Wallet Address</span> shown in the payment box and paste it as the recipient.</p>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="flex gap-3">
                             <div className="flex-shrink-0 w-6 h-6 rounded-full bg-zinc-900 text-white flex items-center justify-center text-xs font-bold z-10">3</div>
                            
                            <div>
                                <h4 className="text-sm font-bold text-zinc-900">Execute & Send</h4>
                                <p className="text-xs text-zinc-500 mt-1 leading-relaxed">Enter the exact <span className="font-bold text-zinc-700">Total Amount</span> ($) and confirm the transaction.</p>
                            </div>
                        </div>
                     </div>
                     
                     <div className="mt-6 pt-6 border-t border-zinc-100">
                        <div className="flex items-start gap-3 mb-4">
                            <ShieldCheck className="text-green-600 flex-shrink-0" size={20} />
                            <div>
                                <h4 className="font-bold text-sm">Secure Transaction</h4>
                                <p className="text-xs text-zinc-500">256-bit SSL Encrypted connection.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <Lock className="text-green-600 flex-shrink-0" size={20} />
                            <div>
                                <h4 className="font-bold text-sm">Discreet Packaging</h4>
                                <p className="text-xs text-zinc-500">Vacuum sealed, plain box delivery.</p>
                            </div>
                        </div>
                     </div>
                     
                     <div className="mt-6 text-center">
                        <Link to="/how-to-pay" className="text-xs font-bold text-primary hover:text-primary-dark hover:underline flex items-center justify-center gap-1">
                            View Full Payment Guide <ExternalLink size={12}/>
                        </Link>
                     </div>
                </div>
            </aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;