import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Mail } from 'lucide-react';

export function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    eventType: '',
    guestCount: '',
    requests: ''
  });

  const WHATSAPP_NUMBER = "2348000000000"; // Replace with actual number
  const EMAIL_ADDRESS = "bookings@fresheat.com"; // Replace with actual email

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const getFormattedMessage = () => {
    return `*New Booking Request*\n\n` +
      `*Name*: ${formData.name}\n` +
      `*Phone*: ${formData.phone}\n` +
      `*Email*: ${formData.email}\n` +
      `*Date*: ${formData.date}\n` +
      `*Event Type*: ${formData.eventType}\n` +
      `*Guest Count*: ${formData.guestCount}\n` +
      `*Special Requests*: ${formData.requests || 'None'}`;
  };

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    const message = encodeURIComponent(getFormattedMessage());
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  const handleEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=FreshEat Booking: ${formData.name}&body=${encodeURIComponent(getFormattedMessage())}`;
  };

  const validate = () => {
    if (!formData.name || !formData.phone || !formData.date || !formData.eventType || !formData.guestCount) {
      alert('Please fill in all required fields.');
      return false;
    }
    return true;
  };

  return (
    <section id="booking" className="bg-dark flex justify-center py-32 px-6 lg:px-12 relative">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <motion.div 
        className="w-full max-w-4xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-16 backdrop-blur-md relative z-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Reserve Your Date</h2>
          <p className="text-white/60 font-light">
            Fill out the form below to initiate your booking process.
          </p>
        </div>

        <form className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-white/80 text-sm font-medium">Full Name *</label>
              <input 
                required type="text" name="name" value={formData.name} onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 focus:bg-white/10 transition-all font-light"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-white/80 text-sm font-medium">Phone Number *</label>
              <input 
                required type="tel" name="phone" value={formData.phone} onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 focus:bg-white/10 transition-all font-light"
                placeholder="+234 800 000 0000"
              />
            </div>
            <div className="space-y-2">
              <label className="text-white/80 text-sm font-medium">Email Address</label>
              <input 
                type="email" name="email" value={formData.email} onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 focus:bg-white/10 transition-all font-light"
                placeholder="john@example.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-white/80 text-sm font-medium">Event Date *</label>
              <input 
                required type="date" name="date" value={formData.date} onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 focus:bg-white/10 transition-all font-light [color-scheme:dark]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-white/80 text-sm font-medium">Event Type *</label>
              <select 
                required name="eventType" value={formData.eventType} onChange={handleChange}
                className="w-full bg-[#111] border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 transition-all font-light appearance-none"
              >
                <option value="" disabled>Select event type</option>
                <option value="Birthday">Birthday</option>
                <option value="Wedding">Wedding</option>
                <option value="Corporate">Corporate</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-white/80 text-sm font-medium">Guest Count *</label>
              <input 
                required type="number" name="guestCount" value={formData.guestCount} onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 focus:bg-white/10 transition-all font-light"
                placeholder="e.g. 50" min="1"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-white/80 text-sm font-medium">Special Requests</label>
            <textarea 
              name="requests" value={formData.requests} onChange={handleChange}
              rows={4}
              className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 focus:bg-white/10 transition-all font-light resize-none"
              placeholder="Any dietary restrictions or preferences?"
            ></textarea>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              type="button" 
              onClick={handleWhatsApp}
              className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold py-4 rounded-xl hover:bg-[#20bd5a] transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              Book via WhatsApp
            </button>
            <button 
              type="button" 
              onClick={handleEmail}
              className="flex-1 flex items-center justify-center gap-2 bg-gold text-dark font-semibold py-4 rounded-xl hover:bg-gold/90 transition-all"
            >
              <Mail className="w-5 h-5" />
              Book via Email
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
