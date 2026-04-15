import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Mail } from 'lucide-react';

const MENU_ITEMS = [
  "Jollof Rice",
  "Fried Rice",
  "Grilled Chicken",
  "Small Chops",
  "Puff Puff",
  "Pepper Soup",
  "Assorted Proteins",
  "Drinks Package"
];

export function OrderForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    date: '',
    portions: '',
    notes: ''
  });
  
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const WHATSAPP_NUMBER = "2348000000000";
  const EMAIL_ADDRESS = "orders@fresheat.com";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleCheckboxChange = (item: string) => {
    setSelectedItems(prev => 
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  const getFormattedMessage = () => {
    return `🍽 *New FreshEat Order*\n\n` +
      `*Name*: ${formData.name}\n` +
      `*Phone*: ${formData.phone}\n` +
      `*Date*: ${formData.date}\n` +
      `*Address*: ${formData.address}\n` +
      `*Items*: ${selectedItems.length > 0 ? selectedItems.join(", ") : 'None selected'}\n` +
      `*Portions*: ${formData.portions}\n` +
      `*Notes*: ${formData.notes || 'None'}`;
  };

  const validate = () => {
    if (!formData.name || !formData.phone || !formData.address || !formData.date || !formData.portions) {
      alert('Please fill in all required fields.');
      return false;
    }
    if (selectedItems.length === 0) {
      alert('Please select at least one menu item.');
      return false;
    }
    return true;
  };

  const handleWhatsApp = () => {
    if (!validate()) return;
    const message = encodeURIComponent(getFormattedMessage());
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  const handleEmail = () => {
    if (!validate()) return;
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=FreshEat Order: ${formData.name}&body=${encodeURIComponent(getFormattedMessage())}`;
  };

  return (
    <section className="bg-dark flex justify-center py-32 px-6 lg:px-12">
      <div className="w-full max-w-4xl">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <img src="/assets/img/icon/titleIconWhite.svg" alt="icon" className="w-4 h-4 md:w-5 md:h-5 object-contain" />
            <span className="text-gold font-medium uppercase tracking-widest text-sm">A La Carte</span>
            <img src="/assets/img/icon/titleIconWhite.svg" alt="icon" className="w-4 h-4 md:w-5 md:h-5 object-contain rotate-180" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Place a Catering Order</h2>
        </motion.div>

        <form className="space-y-12">
          
          {/* Menu Selection */}
          <motion.div 
            className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-full border border-gold text-gold text-sm">1</span>
              Menu Selection *
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {MENU_ITEMS.map((item) => (
                <label key={item} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                  selectedItems.includes(item) 
                    ? 'border-gold bg-gold/10' 
                    : 'border-white/10 hover:border-white/30'
                }`}>
                  <input 
                    type="checkbox" 
                    className="hidden"
                    checked={selectedItems.includes(item)}
                    onChange={() => handleCheckboxChange(item)}
                  />
                  <div className={`w-4 h-4 rounded border flex items-center justify-center ${
                    selectedItems.includes(item) ? 'bg-gold border-gold' : 'border-white/30'
                  }`}>
                    {selectedItems.includes(item) && <div className="w-2 h-2 bg-dark rounded-sm" />}
                  </div>
                  <span className="text-sm font-light">{item}</span>
                </label>
              ))}
            </div>
          </motion.div>

          {/* Order Details */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-full border border-gold text-gold text-sm">2</span>
              Order Details
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input required type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Full Name *" className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 font-light" />
              <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number *" className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 font-light" />
              <input required type="text" name="address" value={formData.address} onChange={handleChange} placeholder="Delivery Address *" className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 font-light md:col-span-2" />
              <input required type="date" name="date" value={formData.date} onChange={handleChange} className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 font-light [color-scheme:dark]" />
              <input required type="number" name="portions" value={formData.portions} onChange={handleChange} placeholder="Number of Portions *" className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 font-light" min="1" />
              <textarea name="notes" value={formData.notes} onChange={handleChange} rows={3} placeholder="Additional Notes" className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 font-light resize-none md:col-span-2"></textarea>
            </div>
          </motion.div>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 pt-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <button type="button" onClick={handleWhatsApp} className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold py-4 rounded-xl hover:bg-[#20bd5a] transition-all">
              <MessageCircle className="w-5 h-5" /> Order via WhatsApp
            </button>
            <button type="button" onClick={handleEmail} className="flex-1 flex items-center justify-center gap-2 bg-gold text-dark font-semibold py-4 rounded-xl hover:bg-gold/90 transition-all">
              <Mail className="w-5 h-5" /> Order via Email
            </button>
          </motion.div>

        </form>
      </div>
    </section>
  );
}
