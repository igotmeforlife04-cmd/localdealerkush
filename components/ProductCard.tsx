import React from 'react';
import { Product, StrainType } from '../types';
import { Plus, Star, Check } from 'lucide-react';
import { useStore } from '../lib/StoreContext';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useStore();

  const getTypeColor = (type: string) => {
    switch (type) {
      case StrainType.SATIVA: return 'text-orange-600 bg-orange-50';
      case StrainType.INDICA: return 'text-purple-600 bg-purple-50';
      case StrainType.HYBRID: return 'text-blue-600 bg-blue-50';
      case StrainType.CBD: return 'text-green-600 bg-green-50';
      case StrainType.ACCESSORY: return 'text-zinc-600 bg-zinc-100';
      default: return 'text-zinc-600 bg-zinc-50';
    }
  };

  const isConcentrate = product.category === 'Concentrates';
  const isAccessory = product.category === 'Accessories';
  const isEdible = product.category === 'Edibles';

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={12}
            className={`${
              star <= Math.round(rating)
                ? 'fill-yellow-400 text-yellow-400'
                : 'fill-zinc-200 text-zinc-200'
            }`}
          />
        ))}
        <span className="text-[10px] text-zinc-400 ml-1 font-medium pt-0.5">{rating}</span>
      </div>
    );
  };

  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-[0_10px_40px_-10px_rgba(5,150,105,0.3)] hover:-translate-y-2 transition-all duration-500 border border-zinc-100 overflow-hidden flex flex-col h-full relative">
      <Link to={`/product/${product.id}`} className="relative aspect-square overflow-hidden bg-zinc-50 block cursor-pointer">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" 
        />
        
        {/* Type Badge */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md w-fit ${getTypeColor(product.type)}`}>
                {product.type}
            </span>
        </div>
        
        {/* Quick Add Overlay - refined to be subtle but accessible */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center translate-y-4 group-hover:translate-y-0">
             <button 
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    addToCart(product);
                }}
                className="w-full bg-white text-zinc-900 px-4 py-3 rounded-lg font-bold text-xs uppercase tracking-wider shadow-lg hover:bg-primary hover:text-white transition-colors"
             >
               Add to Cart
             </button>
        </div>
      </Link>

      <div className="p-4 md:p-5 flex-grow flex flex-col">
        <div className="mb-2">
            {product.rating && (
                <div className="mb-1">
                    {renderStars(product.rating)}
                </div>
            )}
            <Link to={`/product/${product.id}`} className="block">
                <h3 className="font-serif font-bold text-lg text-zinc-900 group-hover:text-primary transition-colors leading-tight">{product.name}</h3>
            </Link>
            {product.flavor && (
                <span className="text-xs text-zinc-400 font-medium block mt-1">Flavor: {Array.isArray(product.flavor) ? product.flavor.join(', ') : product.flavor}</span>
            )}
            {/* Show dosage for edibles near title if space allows, or brand */}
            {isEdible && product.brand && (
                 <span className="text-xs text-zinc-400 font-medium block mt-1">{product.brand}</span>
            )}
        </div>
        
        {/* Conditional Details based on Category */}
        <div className="mb-4 space-y-2">
            
            {/* Standard Cannabis / CBD Display */}
            {!isConcentrate && !isAccessory && !isEdible && (
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-500">
                    <div className="bg-zinc-100 px-2 py-1 rounded">THC: {product.thcPercent}%</div>
                    {product.type !== StrainType.CBD && <div className="bg-zinc-100 px-2 py-1 rounded">CBD: &lt; 1%</div>}
                </div>
            )}

            {/* Edible Display */}
            {isEdible && (
                <div className="flex flex-wrap gap-2 text-xs font-medium text-zinc-500">
                     {product.dosage && <div className="bg-purple-50 text-purple-700 px-2 py-1 rounded border border-purple-100">{product.dosage}</div>}
                </div>
            )}

            {/* Concentrate Display */}
            {isConcentrate && (
                <div className="flex flex-wrap gap-2 text-xs font-medium text-zinc-500">
                    {product.thcPercent && <div className="bg-amber-50 text-amber-700 border border-amber-100 px-2 py-1 rounded">THC: {product.thcPercent}%+</div>}
                    {product.texture && <div className="bg-zinc-100 px-2 py-1 rounded">Tx: {product.texture}</div>}
                    {product.terpenes && <div className="bg-blue-50 text-blue-700 px-2 py-1 rounded">Terps: {product.terpenes}</div>}
                </div>
            )}

            {/* Accessory Display */}
            {isAccessory && product.features && (
                <div className="flex flex-wrap gap-1">
                    {product.features.slice(0, 2).map((feature, idx) => (
                        <span key={idx} className="text-[10px] bg-green-50 text-green-700 px-2 py-1 rounded-full flex items-center gap-1">
                            <Check size={8} /> {feature}
                        </span>
                    ))}
                </div>
            )}
        </div>

        <p className="text-zinc-500 text-xs md:text-sm mb-4 line-clamp-2 leading-relaxed">{product.description}</p>

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-zinc-50">
          <div className="flex flex-col">
             <span className="text-lg font-bold text-zinc-900">${product.price.toFixed(2)}
                {!isAccessory && <span className="text-xs font-normal text-zinc-400 ml-1">/ unit</span>}
             </span>
          </div>
          <button 
            onClick={() => addToCart(product)}
            className="w-8 h-8 rounded-full bg-zinc-100 text-zinc-900 flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;