import React from 'react';
import { IMAGES } from '../constants';
import { Star, Quote, CheckCircle } from 'lucide-react';

const Testimonials = () => {
    const reviews = [
        {
            name: "Michael R.",
            role: "Verified Buyer",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQApcWduyCQ5dYC7asMjh8KdYTQE8GIogug1Q&s",
            text: "I've tried many dispensaries, but the quality here is unmatched. The delivery was super fast and discreet. The flower was fresh and exactly as described.",
            rating: 5,
            date: "2 days ago"
        },
        {
            name: "Jessica K.",
            role: "Loyal Customer",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1xv4aaVi_Azta3GyRemii4jHmBumGtYHTPA&s",
            text: "Absolutely love the edible selection! The packaging is professional and safe. Customer service answered all my questions about dosing. Highly recommend!",
            rating: 5,
            date: "1 week ago"
        },
        {
            name: "David T.",
            role: "Verified Buyer",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQERYd_w-sMxDqfD527nXiPTeeiiget1t3Mbw&s",
            text: "The concentrates are fire. Pure, potent, and clean. It's hard to find this level of quality for such good prices. My go-to spot now.",
            rating: 5,
            date: "3 weeks ago"
        },
        {
            name: "Sarah L.",
            role: "Verified Buyer",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQE_-9Py8QS-6DUMg2IExbs_NjWfIphpN6jg&s",
            text: "Great experience from start to finish. The website is easy to use, and paying with crypto was smooth. The driver was polite and on time.",
            rating: 5,
            date: "1 month ago"
        }
    ];

    return (
        <div className="bg-stone-50 min-h-screen animate-fade-in">
             {/* Header */}
            <div className="bg-zinc-900 text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: `url(${IMAGES.TEXTURE_BG})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">Client Testimonials</h1>
                    <p className="text-zinc-400 max-w-2xl mx-auto text-lg">Don't just take our word for it. See what the community is saying about our premium products and service.</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {reviews.map((review, index) => (
                        <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 hover:shadow-xl transition-shadow duration-300 flex flex-col gap-6">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-4">
                                    <img src={review.image} alt={review.name} className="w-16 h-16 rounded-full object-cover border-2 border-primary/20" />
                                    <div>
                                        <h3 className="font-display font-bold text-lg text-zinc-900">{review.name}</h3>
                                        <div className="flex items-center gap-1 text-xs text-primary font-bold uppercase tracking-wider">
                                            <CheckCircle size={12} /> {review.role}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex text-yellow-400">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={16} className={i < review.rating ? "fill-current" : "text-zinc-200"} />
                                    ))}
                                </div>
                            </div>
                            
                            <div className="relative">
                                <Quote className="absolute -top-2 -left-2 text-zinc-100 w-8 h-8 transform -scale-x-100" />
                                <p className="text-zinc-600 leading-relaxed italic relative z-10 pl-4">
                                    "{review.text}"
                                </p>
                            </div>
                            
                            <div className="mt-auto pt-4 border-t border-zinc-50 text-xs text-zinc-400 font-medium text-right">
                                Posted {review.date}
                            </div>
                        </div>
                    ))}
                 </div>
            </div>
        </div>
    );
};
export default Testimonials;