import React, { useState, useEffect } from 'react';
import { useStore } from '../lib/StoreContext';
import ProductCard from '../components/ProductCard';
import { StrainType } from '../types';
import { CATEGORIES, IMAGES } from '../constants';
import { Filter, ChevronDown, Search, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Shop = () => {
  const { products } = useStore();
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [selectedType, setSelectedType] = useState<StrainType | 'All'>('All');
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // New Filter States
  const [minTHC, setMinTHC] = useState<number>(0);
  const [selectedFlavor, setSelectedFlavor] = useState<string>('All');

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedType, searchQuery, minTHC, selectedFlavor]);

  // Derive unique flavors from products for the filter
  const allFlavors = Array.from(new Set(
    products
      .flatMap(p => Array.isArray(p.flavor) ? p.flavor : [p.flavor])
      .filter(f => f !== undefined)
  ));

  // Filter logic
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All Products' || product.category === selectedCategory;
    const matchesType = selectedType === 'All' || product.type === selectedType;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    // THC Filter Logic (Mainly for concentrates/flowers)
    const matchesTHC = product.thcPercent ? product.thcPercent >= minTHC : true;

    // Flavor Filter Logic (Mainly for papers)
    let matchesFlavor = true;
    if (selectedFlavor !== 'All' && product.flavor) {
        if (Array.isArray(product.flavor)) {
            matchesFlavor = product.flavor.includes(selectedFlavor);
        } else {
            matchesFlavor = product.flavor === selectedFlavor;
        }
    }
    
    return matchesCategory && matchesType && matchesSearch && matchesTHC && matchesFlavor;
  });

  // Pagination Logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Find Featured Vape Products for the special layout
  const keo6ml = products.find(p => p.id === 'v1');
  const keo2ml = products.find(p => p.id === 'v2');
  const keo3ml = products.find(p => p.id === 'v3');
  const showVapeFeature = (selectedCategory === 'All Products' || selectedCategory === 'Vapes') && keo6ml && keo2ml && keo3ml && currentPage === 1;

  return (
    <div className="bg-stone-50 min-h-screen animate-fade-in pb-20">
      {/* Header */}
      <div className="bg-zinc-900 text-white py-12 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `url(${IMAGES.TEXTURE_BG})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}></div>
        <div className="container mx-auto px-4 relative z-10">
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Shop</h1>
            <p className="text-zinc-400 max-w-xl">Explore our premium collection of medical-grade cannabis, curated for quality and potency.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Mobile Filter Toggle */}
            <button 
                className="lg:hidden flex items-center justify-between bg-white p-4 rounded-lg shadow-sm border border-zinc-200 font-bold"
                onClick={() => setShowFilters(!showFilters)}
            >
                <span>Filters & Categories</span>
                <Filter size={20} />
            </button>

            {/* Sidebar */}
            <aside className={`lg:w-1/4 space-y-8 ${showFilters ? 'block' : 'hidden lg:block'}`}>
                {/* Search */}
                <div className="relative">
                    <input 
                        type="text" 
                        placeholder="Search strains..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-white border border-zinc-200 rounded-lg focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
                </div>

                {/* Categories (Visual List) */}
                <div className="bg-white p-6 rounded-xl border border-zinc-100 shadow-sm">
                    <h3 className="font-serif font-bold text-lg mb-4">Categories</h3>
                    <ul className="space-y-1">
                        <li 
                            className={`cursor-pointer px-3 py-2 rounded-md text-sm transition-colors ${selectedCategory === 'All Products' ? 'bg-primary/5 text-primary font-bold' : 'text-zinc-600 hover:bg-zinc-50'}`}
                            onClick={() => {setSelectedCategory('All Products'); setSelectedType('All');}}
                        >
                            All Products
                        </li>
                        {CATEGORIES.map(cat => (
                            <li 
                                key={cat.name}
                                className={`cursor-pointer px-3 py-2 rounded-md text-sm transition-colors ${selectedCategory === cat.name ? 'bg-primary/5 text-primary font-bold' : 'text-zinc-600 hover:bg-zinc-50'}`}
                                onClick={() => setSelectedCategory(cat.name)}
                            >
                                {cat.name}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Advanced Filters */}
                <div className="bg-white p-6 rounded-xl border border-zinc-100 shadow-sm space-y-6">
                    <h3 className="font-serif font-bold text-lg border-b border-zinc-100 pb-2">Refine Results</h3>
                    
                    {/* THC Slider (Only for Concentrate/Flowers) */}
                    {(selectedCategory === 'All Products' || selectedCategory === 'Cannabis' || selectedCategory === 'Concentrates') && (
                        <div>
                            <div className="flex justify-between text-xs font-bold text-zinc-600 mb-2">
                                <span>Min THC %</span>
                                <span>{minTHC}%</span>
                            </div>
                            <input 
                                type="range" 
                                min="0" 
                                max="99" 
                                value={minTHC}
                                onChange={(e) => setMinTHC(parseInt(e.target.value))}
                                className="w-full accent-primary h-1 bg-zinc-200 rounded-lg appearance-none cursor-pointer"
                            />
                        </div>
                    )}

                    {/* Flavor Filter (Only for Accessories or when applicable) */}
                    {allFlavors.length > 0 && (
                        <div>
                            <label className="block text-xs font-bold text-zinc-600 mb-2">Flavor</label>
                            <select 
                                value={selectedFlavor}
                                onChange={(e) => setSelectedFlavor(e.target.value)}
                                className="w-full p-2 text-sm border border-zinc-200 rounded outline-none focus:border-primary"
                            >
                                <option value="All">All Flavors</option>
                                {allFlavors.map(f => (
                                    <option key={f as string} value={f as string}>{f}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    {/* Strain Type Filter */}
                    <div>
                        <h4 className="text-xs font-bold text-zinc-600 mb-3 uppercase tracking-wider">Type</h4>
                        <div className="space-y-2">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <input 
                                    type="radio" 
                                    name="strainType" 
                                    checked={selectedType === 'All'}
                                    onChange={() => setSelectedType('All')}
                                    className="w-4 h-4 text-primary focus:ring-primary border-gray-300"
                                />
                                <span className={`text-sm ${selectedType === 'All' ? 'font-bold text-zinc-900' : 'text-zinc-600'} group-hover:text-primary transition-colors`}>All</span>
                            </label>
                            {Object.values(StrainType).map((type) => (
                                <label key={type} className="flex items-center gap-3 cursor-pointer group">
                                    <input 
                                        type="radio" 
                                        name="strainType" 
                                        checked={selectedType === type}
                                        onChange={() => setSelectedType(type)}
                                        className="w-4 h-4 text-primary focus:ring-primary border-gray-300"
                                    />
                                    <span className={`text-sm ${selectedType === type ? 'font-bold text-zinc-900' : 'text-zinc-600'} group-hover:text-primary transition-colors`}>
                                        {type}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <button 
                        onClick={() => {
                            setSelectedType('All'); 
                            setSearchQuery(''); 
                            setSelectedCategory('All Products');
                            setMinTHC(0);
                            setSelectedFlavor('All');
                        }}
                        className="w-full py-2 text-sm text-zinc-400 hover:text-zinc-900 font-medium border border-zinc-200 rounded hover:border-zinc-900 transition-all"
                    >
                        Reset All Filters
                    </button>
                </div>
            </aside>

            {/* Product Grid */}
            <main className="lg:w-3/4">
                
                {/* FEATURED VAPE COLLECTION: Keo Extracts Grid (Only on Page 1) */}
                {showVapeFeature && keo6ml && keo2ml && keo3ml && (
                    <div className="mb-12">
                         <h2 className="text-2xl font-display font-bold text-zinc-900 mb-6 flex items-center gap-2">
                            FEATURED DROP <span className="text-primary">//</span> KEO EXTRACTS
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-auto md:h-[500px]">
                            {/* Large Feature - 6ML */}
                            <Link to={`/product/${keo6ml.id}`} className="relative group overflow-hidden rounded-xl bg-zinc-900 md:row-span-2 h-[300px] md:h-full">
                                <div className="absolute inset-0 z-0">
                                    <img src={keo6ml.image} alt={keo6ml.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
                                </div>
                                <div className="absolute bottom-0 left-0 p-6 z-10 w-full">
                                    <span className="inline-block bg-primary text-white text-[10px] font-bold px-2 py-1 mb-3 rounded uppercase tracking-wider">New Arrival</span>
                                    <h3 className="text-3xl md:text-4xl font-display font-bold text-white uppercase tracking-tighter leading-none mb-2">
                                        6ML Dual Chamber
                                    </h3>
                                    <p className="text-zinc-400 text-sm font-medium mb-4 line-clamp-2">{keo6ml.description}</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-2xl font-bold text-white">${keo6ml.price}</span>
                                        <div className="bg-white/10 p-2 rounded-full backdrop-blur-sm group-hover:bg-primary group-hover:text-white transition-colors">
                                            <ArrowRight size={20} className="text-white" />
                                        </div>
                                    </div>
                                </div>
                            </Link>

                            {/* Top Right - 2ML */}
                            <Link to={`/product/${keo2ml.id}`} className="relative group overflow-hidden rounded-xl bg-zinc-800 h-[200px] md:h-full">
                                <div className="absolute inset-0 z-0">
                                    <img src={keo2ml.image} alt={keo2ml.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
                                </div>
                                <div className="absolute bottom-0 left-0 p-6 z-10 w-full">
                                    <h3 className="text-xl md:text-2xl font-display font-bold text-white uppercase tracking-tighter leading-none mb-1">
                                        2ML Disposable
                                    </h3>
                                    <span className="text-lg font-bold text-primary">${keo2ml.price}</span>
                                </div>
                            </Link>

                             {/* Bottom Right - 3ML */}
                             <Link to={`/product/${keo3ml.id}`} className="relative group overflow-hidden rounded-xl bg-zinc-800 h-[200px] md:h-full">
                                <div className="absolute inset-0 z-0">
                                    <img src={keo3ml.image} alt={keo3ml.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
                                </div>
                                <div className="absolute bottom-0 left-0 p-6 z-10 w-full">
                                    <h3 className="text-xl md:text-2xl font-display font-bold text-white uppercase tracking-tighter leading-none mb-1">
                                        3ML Disposable
                                    </h3>
                                    <span className="text-lg font-bold text-primary">${keo3ml.price}</span>
                                </div>
                            </Link>
                        </div>
                    </div>
                )}

                <div className="flex justify-between items-center mb-6">
                    <h2 className="font-bold text-zinc-800">Showing {Math.min(filteredProducts.length, itemsPerPage)} of {filteredProducts.length} results</h2>
                    <div className="flex items-center gap-2 text-sm text-zinc-500">
                        <span>Sort by:</span>
                        <select className="bg-transparent border-none font-bold text-zinc-900 outline-none cursor-pointer">
                            <option>Featured</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                        </select>
                    </div>
                </div>

                {filteredProducts.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                            {currentProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>

                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="flex justify-center items-center gap-2">
                                <button 
                                    onClick={() => handlePageChange(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="p-2 rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <ChevronLeft size={20} />
                                </button>
                                
                                <div className="flex gap-1">
                                    {[...Array(totalPages)].map((_, i) => {
                                        const pageNum = i + 1;
                                        // Show first, last, current, and surrounding pages logic could be added for very large numbers
                                        // For now, simple map is okay given max ~15 pages
                                        if (totalPages > 8 && Math.abs(currentPage - pageNum) > 2 && pageNum !== 1 && pageNum !== totalPages) {
                                            if (Math.abs(currentPage - pageNum) === 3) return <span key={i} className="px-2 text-zinc-400">...</span>;
                                            return null;
                                        }

                                        return (
                                            <button
                                                key={pageNum}
                                                onClick={() => handlePageChange(pageNum)}
                                                className={`w-10 h-10 rounded-lg font-bold text-sm transition-colors ${
                                                    currentPage === pageNum 
                                                        ? 'bg-primary text-white shadow-md' 
                                                        : 'bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-50'
                                                }`}
                                            >
                                                {pageNum}
                                            </button>
                                        );
                                    })}
                                </div>

                                <button 
                                    onClick={() => handlePageChange(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="p-2 rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <ChevronRight size={20} />
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="text-center py-20 bg-white rounded-xl border border-dashed border-zinc-200">
                        <p className="text-zinc-500">No products found matching your criteria.</p>
                        <button 
                            onClick={() => {
                                setSelectedType('All'); 
                                setSearchQuery(''); 
                                setSelectedCategory('All Products');
                                setMinTHC(0);
                                setSelectedFlavor('All');
                            }}
                            className="mt-4 text-primary font-bold hover:underline"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}
            </main>
        </div>
      </div>
    </div>
  );
};

export default Shop;