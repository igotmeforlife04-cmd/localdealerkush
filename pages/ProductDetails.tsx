import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useStore } from '../lib/StoreContext';
import { Star, Check, Truck, ShieldCheck, Minus, Plus, ThumbsUp, Zap, ShoppingBag } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { products, addToCart } = useStore();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews'>('description');

  // Scroll to top on id change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-3xl font-display font-bold mb-4">Product Not Found</h2>
        <Link to="/shop" className="text-primary underline font-bold">Return to Shop</Link>
      </div>
    );
  }

  // Related Products (Same category, excluding current)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Expanded Mock Data
  const reviewImages = [
    "https://images.seattletimes.com/wp-content/uploads/2015/09/14c53ac4e4864c22ae40c4e41b796351.jpg?d=780x522",
    "https://static01.nyt.com/images/2024/03/20/multimedia/00cannabis-rollout-zbvl/00cannabis-rollout-zbvl-articleLarge.jpg?quality=75&auto=webp&disable=upscale",
    "https://coloradocannabistours.com/wp-content/uploads/2019/06/ounce-of-marijuana.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS65kVV1SfRDR02y36mqNVdrn0LopstVzJcg&s",
    "https://mmjexpress.cc/wp-content/uploads/2025/01/Mail-Order-Marij.jpg"
  ];

  const reviewTexts = [
    "I was skeptical at first about ordering online, but this strain completely changed my mind. The packaging was incredibly discreet, and as soon as I opened the seal, the room was filled with that pungent, earthy aroma you look for. The high is immediate but smooth, perfect for unwinding after a long shift. Definitely top shelf quality, not that dry stuff you get elsewhere.",
    "Honestly, this is some of the best flower I've had in years. The buds are dense, sticky, and covered in trichomes. It burns slow and clean with white ash, which tells me it was flushed properly. Helped significantly with my insomnia and chronic back pain. 10/10 recommendation for anyone looking for serious relief.",
    "Fast delivery and amazing customer support. The product itself is exactly as described. Very potent effects that last a good few hours. I love the terpene profile on this one, very citrusy with a hint of pine. It's a bit harsh on the throat if you roll it too tight, but smooth in a vape. Will be buying the ounce next time.",
    "Local Kush Dealer never misses. This batch is fresh, sticky, and loud. The effects are heavy behind the eyes, instant couch-lock mode. Perfect for movie nights or just chilling. My order arrived in 2 days and came with some free papers. You guys are legends.",
    "A fantastic experience from start to finish. The website was easy to navigate, and the crypto payment was straightforward. As for the product, the bag appeal is insane. Big, frosty nugs that smell like heaven. Smokes great in a bong, very smooth inhale. Keeps me relaxed without being too sedated."
  ];

  // Generate verified reviews
  const mockReviews = Array.from({ length: 5 }).map((_, i) => ({
    user: `Anonymous01${Math.floor(Math.random() * 9000) + 1000}`,
    rating: 5,
    date: `${Math.floor(Math.random() * 14) + 1} days ago`,
    text: reviewTexts[i],
    image: reviewImages[i]
  }));

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
        addToCart(product);
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  return (
    <div className="bg-white min-h-screen animate-fade-in pb-20">
      <div className="container mx-auto px-4 py-12">
        
        {/* Breadcrumb */}
        <div className="text-sm text-zinc-500 mb-8 font-medium">
            <Link to="/" className="hover:text-primary">Home</Link> / <Link to="/shop" className="hover:text-primary">Shop</Link> / <span className="text-zinc-900">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* Image Section */}
            <div className="bg-zinc-50 rounded-2xl overflow-hidden shadow-sm border border-zinc-100 aspect-square">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>

            {/* Info Section */}
            <div className="flex flex-col">
                <div className="mb-2 flex items-center gap-2">
                    <span className="bg-zinc-100 text-zinc-600 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">{product.category}</span>
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">{product.type}</span>
                    {product.inStock ? (
                        <span className="text-green-600 text-xs font-bold flex items-center gap-1"><Check size={12}/> In Stock</span>
                    ) : (
                        <span className="text-red-500 text-xs font-bold">Out of Stock</span>
                    )}
                </div>

                <h1 className="text-4xl md:text-5xl font-display font-bold text-zinc-900 mb-4">{product.name}</h1>
                
                <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={18} className={i < Math.round(product.rating || 5) ? 'fill-current' : 'text-zinc-200'} />
                        ))}
                    </div>
                    <span className="text-sm text-zinc-500 font-medium">({product.reviews || 58} Reviews)</span>
                </div>

                <div className="text-3xl font-bold text-zinc-900 mb-8 font-display">
                    ${product.price.toFixed(2)}
                </div>

                <p className="text-zinc-600 leading-relaxed mb-8 text-lg font-light">
                    {product.description}
                </p>

                {/* Quick Details Grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                     {product.thcPercent && (
                        <div className="bg-zinc-50 p-3 rounded border border-zinc-100">
                            <span className="block text-xs text-zinc-400 uppercase font-bold">THC Content</span>
                            <span className="font-bold text-zinc-900">{product.thcPercent}%</span>
                        </div>
                     )}
                     {product.flavor && (
                        <div className="bg-zinc-50 p-3 rounded border border-zinc-100">
                            <span className="block text-xs text-zinc-400 uppercase font-bold">Flavor Profile</span>
                            <span className="font-bold text-zinc-900">{Array.isArray(product.flavor) ? product.flavor.join(', ') : product.flavor}</span>
                        </div>
                     )}
                </div>

                {/* Actions: Quantity, Buy Now, Add to Cart */}
                <div className="flex flex-col gap-4 mb-8">
                     <div className="flex items-center gap-4">
                        <div className="flex items-center border border-zinc-200 rounded-lg">
                            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 hover:bg-zinc-50 text-zinc-600"><Minus size={16}/></button>
                            <span className="px-4 font-bold w-12 text-center">{quantity}</span>
                            <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-3 hover:bg-zinc-50 text-zinc-600"><Plus size={16}/></button>
                        </div>
                     </div>
                     
                     <div className="flex gap-4">
                        <button 
                            onClick={handleBuyNow}
                            className="flex-1 bg-primary hover:bg-primary-dark text-white font-bold uppercase tracking-widest py-4 rounded-lg shadow-lg hover:shadow-primary/30 transition-all font-display text-lg flex items-center justify-center gap-2"
                        >
                            <Zap size={20} className="fill-current" /> Buy Now
                        </button>
                        <button 
                            onClick={handleAddToCart}
                            className="flex-1 bg-white border-2 border-zinc-900 text-zinc-900 hover:bg-zinc-50 font-bold uppercase tracking-widest py-4 rounded-lg transition-all font-display text-lg flex items-center justify-center gap-2"
                        >
                            <ShoppingBag size={20} /> Add to Cart
                        </button>
                     </div>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-2 gap-4 text-xs text-zinc-500">
                    <div className="flex items-center gap-2">
                        <Truck size={16} className="text-primary"/> <span>Free shipping on orders over $150</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <ShieldCheck size={16} className="text-primary"/> <span>100% Secure Checkout</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Tabs Section */}
        <div className="mb-20">
            <div className="flex border-b border-zinc-200 mb-8">
                <button 
                    onClick={() => setActiveTab('description')}
                    className={`px-8 py-4 font-bold uppercase tracking-wider text-sm border-b-2 transition-colors font-display ${activeTab === 'description' ? 'border-primary text-zinc-900' : 'border-transparent text-zinc-400 hover:text-zinc-600'}`}
                >
                    Description
                </button>
                <button 
                    onClick={() => setActiveTab('reviews')}
                    className={`px-8 py-4 font-bold uppercase tracking-wider text-sm border-b-2 transition-colors font-display ${activeTab === 'reviews' ? 'border-primary text-zinc-900' : 'border-transparent text-zinc-400 hover:text-zinc-600'}`}
                >
                    Reviews ({product.reviews || 58})
                </button>
            </div>

            {activeTab === 'description' ? (
                <div className="prose max-w-4xl text-zinc-600 space-y-8">
                    <div>
                        <p className="text-lg leading-relaxed text-zinc-700">
                            {product.description} This premium product is cultivated with the utmost care by expert growers, ensuring a robust cannabinoid profile and a terpene-rich experience that connoisseurs appreciate. Whether you are seeking therapeutic relief or recreational enjoyment, this strain delivers consistent, high-quality results.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-100">
                            <h3 className="text-xl font-display font-bold text-zinc-900 mb-3 flex items-center gap-2">
                                <span className="w-1 h-6 bg-primary rounded-full"></span>
                                Experience & Effects
                            </h3>
                            <p className="leading-relaxed">
                                Prepare for a journey of relaxation and euphoria. Users report an immediate onset of cerebral uplift, followed by a soothing body melt that dissolves tension and stress. Ideal for evening use or lazy weekends, this product provides a consistent and reliable experience that seasoned veterans and newcomers alike will respect.
                            </p>
                        </div>

                        <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-100">
                            <h3 className="text-xl font-display font-bold text-zinc-900 mb-3 flex items-center gap-2">
                                <span className="w-1 h-6 bg-primary rounded-full"></span>
                                Aroma & Flavor
                            </h3>
                            <p className="leading-relaxed">
                                The sensory profile is complex and inviting, boasting notes of earth, pine, and subtle sweet undertones. Upon use, the flavor translates perfectly, offering a smooth experience with a distinct, pleasant aftertaste that lingers on the palate.
                            </p>
                        </div>
                    </div>

                    {product.features && (
                        <div>
                            <h3 className="text-xl font-display font-bold text-zinc-900 mb-4">Highlights</h3>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                                {product.features.map(f => (
                                    <li key={f} className="flex items-center gap-2 bg-white p-3 rounded shadow-sm border border-zinc-100 text-sm font-medium">
                                        <div className="bg-green-100 p-1 rounded-full"><Check size={12} className="text-green-600"/></div>
                                        {f}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            ) : (
                <div className="space-y-8 max-w-4xl">
                    <div className="flex items-center justify-between border-b border-zinc-100 pb-6">
                        <h3 className="text-2xl font-display font-bold">Customer Reviews</h3>
                        <button className="bg-zinc-900 text-white px-6 py-2 rounded text-sm font-bold uppercase tracking-wider hover:bg-zinc-800 transition-colors">
                            Write a Review
                        </button>
                    </div>

                    {mockReviews.map((review, i) => (
                        <div key={i} className="bg-white p-0 md:p-6 md:rounded-xl md:border md:border-zinc-100 flex flex-col md:flex-row gap-6">
                            {/* Reviewer Info (Mobile: Top, Desktop: Left) */}
                            <div className="md:w-48 flex-shrink-0 flex md:flex-col items-center md:items-start gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-zinc-200 to-zinc-300 rounded-full flex items-center justify-center font-bold text-zinc-500 text-xs">
                                    {review.user.substring(0, 2)}
                                </div>
                                <div>
                                    <span className="font-bold text-zinc-900 block text-sm">{review.user}</span>
                                    <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full flex items-center gap-1 w-fit mt-1 border border-green-100">
                                        <Check size={10}/> Verified
                                    </span>
                                </div>
                            </div>

                            {/* Review Content */}
                            <div className="flex-grow">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex text-yellow-400">
                                        {[...Array(5)].map((_, starI) => (
                                            <Star key={starI} size={16} className={starI < review.rating ? 'fill-current' : 'text-zinc-300'} />
                                        ))}
                                    </div>
                                    <span className="text-xs text-zinc-400 font-medium">{review.date}</span>
                                </div>
                                
                                <p className="text-zinc-700 leading-relaxed mb-4 text-sm md:text-base">"{review.text}"</p>
                                
                                {/* Customer Image */}
                                <div className="mb-4">
                                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-lg overflow-hidden border border-zinc-200 cursor-pointer hover:opacity-90 transition-opacity">
                                        <img src={review.image} alt="Customer Review" className="w-full h-full object-cover" />
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 pt-4 border-t border-zinc-50">
                                    <button className="text-xs text-zinc-500 hover:text-primary flex items-center gap-1 font-medium transition-colors">
                                        <ThumbsUp size={14} /> Helpful (2)
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>

        {/* Related Products */}
        <div>
            <h2 className="text-3xl font-display font-bold text-zinc-900 mb-8 border-t border-zinc-100 pt-12">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map(p => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetails;