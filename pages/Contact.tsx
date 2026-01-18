import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { IMAGES } from '../constants';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock submission
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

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
                    <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">Contact Us</h1>
                    <p className="text-zinc-400 max-w-2xl mx-auto text-lg">Have questions about your order or our products? Drop us a line.</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                 <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-zinc-100">
                    {submitted ? (
                        <div className="flex flex-col items-center justify-center text-center py-16 animate-fade-in-up">
                            <div className="bg-green-100 p-4 rounded-full mb-6">
                                <CheckCircle size={48} className="text-green-600" />
                            </div>
                            <h2 className="text-2xl font-display font-bold text-zinc-900 mb-2">Message Sent!</h2>
                            <p className="text-zinc-500">Thank you for contacting us. We will get back to you shortly.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold text-zinc-600 mb-2 uppercase tracking-wide">Name</label>
                                    <input 
                                        type="text" 
                                        required
                                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                                        placeholder="John Doe"
                                        value={formData.name}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-zinc-600 mb-2 uppercase tracking-wide">Email</label>
                                    <input 
                                        type="email" 
                                        required
                                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                                        placeholder="john@example.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    />
                                </div>
                             </div>

                             <div>
                                <label className="block text-xs font-bold text-zinc-600 mb-2 uppercase tracking-wide">Subject</label>
                                <select 
                                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                                    value={formData.subject}
                                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                                >
                                    <option value="" disabled>Select a topic</option>
                                    <option value="Order Inquiry">Order Inquiry</option>
                                    <option value="Product Question">Product Question</option>
                                    <option value="Shipping Support">Shipping Support</option>
                                    <option value="Other">Other</option>
                                </select>
                             </div>

                             <div>
                                <label className="block text-xs font-bold text-zinc-600 mb-2 uppercase tracking-wide">Message</label>
                                <textarea 
                                    required
                                    rows={6}
                                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                                    placeholder="How can we help you today?"
                                    value={formData.message}
                                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                                />
                             </div>

                             <button 
                                type="submit" 
                                className="w-full bg-primary hover:bg-primary-dark text-white font-bold uppercase tracking-widest py-4 rounded-lg shadow-lg hover:shadow-primary/30 transition-all font-display flex items-center justify-center gap-2"
                             >
                                Send Message <Send size={18} />
                             </button>
                        </form>
                    )}
                 </div>
            </div>
        </div>
    );
};
export default Contact;