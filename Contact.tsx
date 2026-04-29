import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, Clock, Send, CheckCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
    }, 4000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-stone-50 min-h-screen font-sans text-stone-700 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-emerald-800 font-bold tracking-wider text-xs bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full uppercase">Get In Touch</span>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mt-4">We are Here to Help!</h1>
          <p className="text-stone-500 mt-2 max-w-xl mx-auto text-sm sm:text-base">
            Have questions about your milk delivery, subscription changes, or farm visit bookings? Reach out via form, call, or WhatsApp!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column - Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Quick Contact methods */}
            <div className="bg-white rounded-xl border p-6 shadow-sm flex items-start space-x-4">
              <div className="p-3 bg-emerald-50 text-emerald-800 rounded-lg"><Phone className="h-6 w-6" /></div>
              <div>
                <h4 className="font-serif font-bold text-lg text-stone-900 mb-1">Call Customer Care</h4>
                <p className="text-sm text-stone-600 font-semibold">+91 98765 43210</p>
                <p className="text-xs text-stone-400 mt-0.5">Toll-free. Available Monday to Sunday.</p>
              </div>
            </div>

            <div className="bg-white rounded-xl border p-6 shadow-sm flex items-start space-x-4">
              <div className="p-3 bg-emerald-50 text-emerald-800 rounded-lg"><Mail className="h-6 w-6" /></div>
              <div>
                <h4 className="font-serif font-bold text-lg text-stone-900 mb-1">Email Support</h4>
                <p className="text-sm text-stone-600 font-semibold">care@farmfreshdairy.com</p>
                <p className="text-xs text-stone-400 mt-0.5">We typically respond within 2 to 4 business hours.</p>
              </div>
            </div>

            <div className="bg-white rounded-xl border p-6 shadow-sm flex items-start space-x-4">
              <div className="p-3 bg-emerald-50 text-emerald-800 rounded-lg"><MapPin className="h-6 w-6" /></div>
              <div>
                <h4 className="font-serif font-bold text-lg text-stone-900 mb-1">Farm & Office Location</h4>
                <p className="text-sm text-stone-600 leading-tight">FarmFresh Eco-Acre, Village Nelamangala, Bengaluru Outer Ring Road, Karnataka - 562123</p>
              </div>
            </div>

            {/* WhatsApp Integration Banner */}
            <div className="bg-emerald-900 text-white rounded-xl p-6 shadow-md flex items-center justify-between border-b-4 border-emerald-400">
              <div className="flex items-start space-x-3 max-w-[70%]">
                <MessageSquare className="h-8 w-8 text-amber-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-sm">Instant WhatsApp Support</h4>
                  <p className="text-xs text-emerald-200 mt-1">Chat directly with our support desk for quick subscription pauses or billing queries.</p>
                </div>
              </div>
              <a 
                href="https://wa.me/919876543210?text=Hi!%20I'm%20a%20customer%20at%20FarmFresh%20Dairy%20and%20need%20assistance."
                target="_blank" rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold p-3 px-4 rounded-lg flex items-center justify-center text-xs shadow transition flex-shrink-0 animate-bounce"
              >
                <span>Chat Now</span>
              </a>
            </div>

            {/* Timing notice */}
            <div className="bg-stone-100 border p-4 rounded-lg flex items-start space-x-2 text-xs">
              <Clock className="h-4 w-4 text-stone-500 mt-0.5" />
              <div>
                <span className="font-bold text-stone-700">Office Timings: </span>
                <span>Our administrative offices operate from 9:00 AM to 6:00 PM, Monday to Saturday. Delivery support operates 265 days a year from 5:00 AM to 8:00 AM for early morning assistance.</span>
              </div>
            </div>

          </div>

          {/* Right Column - Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-xl border shadow-sm p-6 sm:p-8">
              <h3 className="font-serif font-bold text-xl text-stone-900 border-b pb-4 mb-6">
                Send Us a Message
              </h3>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-xl text-center flex flex-col items-center justify-center text-emerald-800 animate-scale-in">
                  <CheckCircle className="h-12 w-12 text-emerald-600 mb-3 animate-bounce" />
                  <h4 className="font-bold text-lg">Thank You! Message Sent.</h4>
                  <p className="text-xs sm:text-sm text-emerald-700 mt-1 max-w-sm">We have received your request. A customer care representative will contact you at your email address within a few hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Your Name</label>
                      <input
                        type="text" name="name" required
                        value={formData.name} onChange={handleInputChange}
                        className="w-full border p-2.5 rounded-lg bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Email Address</label>
                      <input
                        type="email" name="email" required
                        value={formData.email} onChange={handleInputChange}
                        className="w-full border p-2.5 rounded-lg bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Subject</label>
                    <select
                      name="subject"
                      value={formData.subject} onChange={handleInputChange}
                      className="w-full border p-2.5 rounded-lg bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Delivery Issue">Milk Delivery Issue</option>
                      <option value="Subscription Edit">Subscription Modification</option>
                      <option value="Farm Visit">Farm Visit Questions</option>
                      <option value="Bulk Order">Bulk & Commercial Orders</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Your Message</label>
                    <textarea
                      name="message" required rows={5}
                      value={formData.message} onChange={handleInputChange}
                      className="w-full border p-2.5 rounded-lg bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition"
                      placeholder="Please type your message, subscription ID, or order details here..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 px-4 rounded-lg shadow-md transition flex items-center justify-center space-x-1.5 text-base"
                  >
                    <Send className="h-4 w-4" />
                    <span>Submit Query</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
