import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, Clock, MessageSquare, ShieldCheck, MapPin, Check } from 'lucide-react';
import { dbService, Booking } from '../../services/db';
import { useAuth } from '../../context/AuthContext';
import { RazorpayModal } from '../../components/RazorpayModal';

export const BookFarmVisit: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    date: '',
    time: '10:00 AM',
    guests: 2,
    notes: ''
  });

  const [isRazorpayOpen, setIsRazorpayOpen] = useState<boolean>(false);

  // Constants
  const FEE_PER_GUEST = 100; // Refundable booking fee
  const totalAmount = formData.guests * FEE_PER_GUEST;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) || 1 : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login?redirect=book-visit');
      return;
    }
    
    // basic validation
    if (!formData.date) {
      alert('Please select a date for your visit.');
      return;
    }

    setIsRazorpayOpen(true);
  };

  const handlePaymentSuccess = (paymentId: string) => {
    if (!user) return;

    const newBooking: Booking = {
      id: 'book_' + Math.random().toString(36).substr(2, 9),
      userId: user.id,
      customerName: formData.name,
      customerEmail: formData.email,
      customerPhone: formData.phone,
      date: formData.date,
      time: formData.time,
      guests: formData.guests,
      status: 'confirmed',
      notes: formData.notes,
      createdAt: new Date().toISOString()
    };

    // Save booking in db
    dbService.saveBooking(newBooking);

    // Save payment
    dbService.savePayment({
      id: 'pay_b' + Math.random().toString(36).substr(2, 7),
      orderId: newBooking.id,
      type: 'booking',
      customerName: formData.name,
      amount: totalAmount,
      method: 'Card',
      status: 'success',
      razorpayPaymentId: paymentId,
      createdAt: new Date().toISOString()
    });

    setIsRazorpayOpen(false);
    navigate('/dashboard?tab=bookings&success=true');
  };

  // Get tomorrow's date string for min date in picker
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDateStr = tomorrow.toISOString().split('T')[0];

  return (
    <div className="bg-stone-50 min-h-screen py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Section */}
        <div 
          className="relative rounded-2xl overflow-hidden mb-12 bg-cover bg-center text-white p-8 md:p-16 text-center shadow-md"
          style={{ backgroundImage: "linear-gradient(rgba(15, 27, 12, 0.6), rgba(15, 27, 12, 0.7)), url('https://images.unsplash.com/photo-1500595044483-cd3c9063c292?auto=format&fit=crop&q=80&w=1200')" }}
        >
          <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-serif font-bold mb-3 animate-fade-in">
              Book a Farm Visit Tour
            </h1>
            <p className="text-stone-200 text-sm md:text-base leading-relaxed">
              Step into our lush organic pastures, meet our happy Gir cows, witness our state-of-the-art hygienic automated milking, and enjoy an authentic farm-fresh traditional breakfast!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column - Booking Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm">
              <h2 className="font-serif font-bold text-2xl text-stone-900 mb-6 flex items-center space-x-2 border-b pb-4">
                <Calendar className="h-6 w-6 text-emerald-800" />
                <span>Reserve Your Tour Slot</span>
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-500 tracking-wider mb-1 uppercase">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full border p-2.5 rounded-lg text-sm bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 tracking-wider mb-1 uppercase">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full border p-2.5 rounded-lg text-sm bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition"
                      placeholder="e.g. 9876543210"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-500 tracking-wider mb-1 uppercase">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full border p-2.5 rounded-lg text-sm bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition"
                    placeholder="you@example.com"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-500 tracking-wider mb-1 uppercase">Date of Visit</label>
                    <input
                      type="date"
                      name="date"
                      required
                      min={minDateStr}
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full border p-2.5 rounded-lg text-sm bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 tracking-wider mb-1 uppercase">Time Slot</label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full border p-2.5 rounded-lg text-sm bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition"
                    >
                      <option value="10:00 AM">10:00 AM (Morning Tour)</option>
                      <option value="12:00 PM">12:00 PM (Noon Tour)</option>
                      <option value="03:00 PM">03:00 PM (Evening Tour)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 tracking-wider mb-1 uppercase">Number of Guests</label>
                    <div className="relative">
                      <input
                        type="number"
                        name="guests"
                        required
                        min="1"
                        max="15"
                        value={formData.guests}
                        onChange={handleInputChange}
                        className="w-full border p-2.5 rounded-lg text-sm bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition pl-8"
                      />
                      <Users className="h-4 w-4 text-stone-400 absolute left-2.5 top-3" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-500 tracking-wider mb-1 uppercase">Special Requests / Notes (Optional)</label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full border p-2.5 rounded-lg text-sm bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition"
                    placeholder="Let us know if you are coming with children, have walking difficulties, or have food allergies for breakfast..."
                  />
                </div>

                <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-lg flex items-start space-x-3 text-xs sm:text-sm text-emerald-800">
                  <ShieldCheck className="h-5 w-5 text-emerald-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Fully Adjustable Fee: </span>
                    We charge a nominal booking fee of ₹100 per guest to prevent spam reservations. This fee is <span className="font-bold border-b border-emerald-800">100% adjustable</span> against any dairy products purchased at the farm shop during your visit!
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3.5 px-6 rounded-lg shadow-md hover:shadow-lg transition text-center flex items-center justify-center space-x-2 text-base mt-2"
                >
                  <Clock className="h-5 w-5" />
                  <span>Reserve & Pay ₹{totalAmount}</span>
                </button>
              </form>
            </div>
          </div>

          {/* Right Column - Visit Details & Info */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Visit Details & Cost Card */}
            <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
              <h3 className="font-serif font-bold text-lg text-stone-900 pb-3 border-b mb-4">
                Booking Summary
              </h3>
              <ul className="space-y-2 text-sm text-stone-600 mb-6">
                <li className="flex justify-between">
                  <span>Selected Date:</span>
                  <span className="font-semibold text-stone-800">{formData.date ? new Date(formData.date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : 'Not Selected'}</span>
                </li>
                <li className="flex justify-between">
                  <span>Time Slot:</span>
                  <span className="font-semibold text-stone-800">{formData.time}</span>
                </li>
                <li className="flex justify-between">
                  <span>Number of Visitors:</span>
                  <span className="font-semibold text-stone-800">{formData.guests} {formData.guests > 1 ? 'Guests' : 'Guest'}</span>
                </li>
                <li className="flex justify-between border-t pt-2 mt-2 font-bold text-stone-800">
                  <span>Booking Fee (₹100 × {formData.guests}):</span>
                  <span className="text-emerald-800 text-lg">₹{totalAmount}</span>
                </li>
              </ul>
              
              <div className="text-[11px] text-stone-400 leading-normal flex items-center bg-stone-50 p-2 rounded">
                <Check className="h-4 w-4 text-emerald-700 mr-2 flex-shrink-0" />
                <span>You will receive a printable pass on your dashboard and a WhatsApp confirmation immediately after payment.</span>
              </div>
            </div>

            {/* Farm Guidelines */}
            <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
              <h3 className="font-serif font-bold text-lg text-stone-900 mb-4 flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-emerald-700" />
                <span>Tour Highlights & Rules</span>
              </h3>
              
              <div className="space-y-4 text-sm text-stone-600">
                <div className="flex items-start space-x-2">
                  <span className="bg-emerald-50 text-emerald-700 font-bold h-5 w-5 rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5">1</span>
                  <div>
                    <p className="font-bold text-stone-800">Tour Duration:</p>
                    <p className="text-xs">The guided farm tour takes approximately 1.5 to 2 hours. This includes walking through our cow barns, the milking facility, and our fodder grass hydroponics unit.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <span className="bg-emerald-50 text-emerald-700 font-bold h-5 w-5 rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5">2</span>
                  <div>
                    <p className="font-bold text-stone-800">Dress Comfortably:</p>
                    <p className="text-xs">Please wear comfortable walking shoes and breathable clothing. Hats and sunglasses are recommended for sunny days.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <span className="bg-emerald-50 text-emerald-700 font-bold h-5 w-5 rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5">3</span>
                  <div>
                    <p className="font-bold text-stone-800">Ethical Standards:</p>
                    <p className="text-xs">To ensure our animals remain stress-free, guests are requested to speak softly around the barns and follow the guide's instructions during calf petting.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-2">
                  <span className="bg-emerald-50 text-emerald-700 font-bold h-5 w-5 rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5">4</span>
                  <div>
                    <p className="font-bold text-stone-800">Traditional Breakfast Buffet:</p>
                    <p className="text-xs">Enjoy fresh idli/dosa with farm-butter, kheer, lassi, paneer pakoras, and fresh hot tea/coffee straight from our kitchens. Fully included in your pass!</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Support info */}
            <div className="bg-emerald-900 text-white p-4 rounded-xl flex items-center space-x-3 shadow-md">
              <MessageSquare className="h-8 w-8 text-amber-400" />
              <div>
                <p className="font-bold text-sm">Need help or bulk booking?</p>
                <p className="text-xs text-emerald-200">Contact our visitor desk at <span className="font-semibold text-amber-400">+91 98765 43211</span> for school groups or corporate outings.</p>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Razorpay Modal */}
      {user && (
        <RazorpayModal
          isOpen={isRazorpayOpen}
          onClose={() => setIsRazorpayOpen(false)}
          amount={totalAmount}
          description={`Farm Visit Booking for ${formData.guests} Guests on ${formData.date}`}
          customerName={formData.name}
          customerEmail={formData.email}
          customerPhone={formData.phone}
          onSuccess={handlePaymentSuccess}
        />
      )}

    </div>
  );
};
