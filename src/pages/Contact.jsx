import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message content is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Save inquiries to localStorage
    const inquiries = JSON.parse(localStorage.getItem('luxe_inquiries') || '[]');
    inquiries.push({
      ...formData,
      timestamp: new Date().toLocaleString()
    });
    localStorage.setItem('luxe_inquiries', JSON.stringify(inquiries));

    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
    setTimeout(() => setSubmitted(false), 6000);
  };

  const triggerCall = () => {
    window.location.href = "tel:+15557895893";
  };

  const triggerWhatsApp = () => {
    window.open(`https://wa.me/15557895893?text=Hi%20Luxe%20Beauty%20Studio!%20I%20would%20like%20to%20ask%20a%20question.`, '_blank');
  };

  return (
    <div className="animate-fade-in py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-[#B76E79] font-semibold">Get In Touch</span>
          <h1 className="font-serif text-3xl md:text-5xl text-luxury-dark tracking-wide font-medium mt-2">
            Contact Luxe Studio
          </h1>
          <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-4" />
        </div>

        {/* Double Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          
          {/* Column 1: Contact Details & Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="font-serif text-2xl text-luxury-dark font-medium mb-4">
                Connect With Us
              </h2>
              <p className="text-xs md:text-sm text-gray-500 font-light leading-relaxed">
                Have questions about bridal packages, corporate bookings, or specialized color therapy? Send us a message or contact our client coordinators.
              </p>
            </div>

            <div className="space-y-6">
              
              {/* Phone Card */}
              <div className="flex items-start gap-4 p-5 border border-gray-100 bg-[#FAFAF9]/60">
                <Phone className="text-luxury-rose mt-1 shrink-0" size={20} />
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-luxury-dark font-semibold mb-1">Call Booking Desk</h4>
                  <p className="text-sm font-serif font-bold text-luxury-dark mb-2">+1 (555) 789-LUXE</p>
                  <button 
                    onClick={triggerCall}
                    className="text-[10px] uppercase tracking-widest font-bold text-luxury-rose hover:text-luxury-dark transition-colors"
                  >
                    Click to Call Now
                  </button>
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="flex items-start gap-4 p-5 border border-gray-100 bg-[#FAFAF9]/60">
                <MessageSquare className="text-luxury-rose mt-1 shrink-0" size={20} />
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-luxury-dark font-semibold mb-1">WhatsApp Chat Support</h4>
                  <p className="text-xs text-gray-500 font-light mb-3">Instant replies for session reservations and styling ideas.</p>
                  <button 
                    onClick={triggerWhatsApp}
                    className="bg-[#25D366] hover:bg-[#20ba5a] text-white text-[10px] uppercase tracking-widest px-4 py-2 font-bold transition-colors"
                  >
                    Chat on WhatsApp
                  </button>
                </div>
              </div>

              {/* Contact Email & Hours */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <div className="flex gap-3 text-xs md:text-sm text-gray-500 font-light">
                  <Mail size={16} className="text-[#C5A880] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-luxury-dark">Email Support</span>
                    <span className="block">appointments@luxebeautystudio.com</span>
                  </div>
                </div>

                <div className="flex gap-3 text-xs md:text-sm text-gray-500 font-light">
                  <MapPin size={16} className="text-[#C5A880] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-luxury-dark">Our Location</span>
                    <span className="block">124 Luxury Avenue, Suite 500, New York, NY 10012</span>
                  </div>
                </div>

                <div className="flex gap-3 text-xs md:text-sm text-gray-500 font-light">
                  <Clock size={16} className="text-[#C5A880] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-luxury-dark">Business Hours</span>
                    <span className="block">Monday - Saturday: 9:00 AM - 8:00 PM</span>
                    <span className="block text-rose-400">Sunday: Closed (Available for pre-booked weddings only)</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Column 2: Inquiry Form */}
          <div className="lg:col-span-7 bg-[#FFF0F2]/20 border border-[#C5A880]/15 p-6 md:p-8 rounded-sm">
            <h3 className="font-serif text-xl md:text-2xl text-luxury-dark font-medium mb-6">
              Send An Inquiry
            </h3>
            
            {submitted ? (
              <div className="py-12 text-center flex flex-col justify-center items-center">
                <CheckCircle2 size={48} className="text-luxury-rose animate-bounce mb-3" />
                <h4 className="font-serif text-lg font-bold text-luxury-dark mb-1">Message Sent!</h4>
                <p className="text-xs text-gray-500 max-w-xs">Thank you for contacting us. A Luxe customer coordinator will follow up within 24 business hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Name */}
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-luxury-dark font-semibold mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full bg-white border border-gray-200 py-2.5 px-4 text-xs focus:outline-none focus:border-luxury-rose transition-all"
                  />
                  {errors.name && <p className="text-red-500 text-[10px] mt-1">{errors.name}</p>}
                </div>

                {/* Email & Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-luxury-dark font-semibold mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="email@example.com"
                      className="w-full bg-white border border-gray-200 py-2.5 px-4 text-xs focus:outline-none focus:border-luxury-rose transition-all"
                    />
                    {errors.email && <p className="text-red-500 text-[10px] mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-luxury-dark font-semibold mb-1">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(555) 000-0000"
                      className="w-full bg-white border border-gray-200 py-2.5 px-4 text-xs focus:outline-none focus:border-luxury-rose transition-all"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-luxury-dark font-semibold mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Bridal Package Inquiry"
                    className="w-full bg-white border border-gray-200 py-2.5 px-4 text-xs focus:outline-none focus:border-luxury-rose transition-all"
                  />
                  {errors.subject && <p className="text-red-500 text-[10px] mt-1">{errors.subject}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-luxury-dark font-semibold mb-1">
                    Your Message
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write details of your styling questions..."
                    className="w-full bg-white border border-gray-200 py-2.5 px-4 text-xs focus:outline-none focus:border-luxury-rose transition-all resize-none"
                  />
                  {errors.message && <p className="text-red-500 text-[10px] mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full bg-luxury-dark hover:bg-luxury-rose text-white text-[10px] uppercase tracking-widest py-3 font-semibold transition-all flex items-center justify-center gap-2"
                >
                  <Send size={12} /> Send Message
                </button>

              </form>
            )}
          </div>

        </div>

        {/* Map Section */}
        <div className="w-full bg-white border border-gray-100 shadow-sm overflow-hidden p-3.5">
          <h3 className="font-serif text-lg text-luxury-dark font-medium mb-3">Our Location Map</h3>
          {/* Simulated Premium Map Card */}
          <div 
            onClick={() => window.open('https://maps.google.com/?q=124+Luxury+Avenue,+New+York,+NY', '_blank')}
            className="w-full aspect-[21/9] min-h-[220px] bg-[#E8ECEF] border border-dashed border-gray-200 flex flex-col justify-center items-center text-center cursor-pointer hover:border-luxury-rose transition-all relative group select-none"
          >
            {/* Elegant map styling markers */}
            <div className="absolute inset-0 bg-[radial-gradient(#C5A880_1px,transparent_1px)] [background-size:16px_16px] opacity-25" />
            <div className="relative z-10 p-6 flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-white shadow-xl flex items-center justify-center text-luxury-rose mb-3 group-hover:scale-110 transition-transform">
                <MapPin size={28} className="fill-current text-luxury-rose" />
              </div>
              <h4 className="font-serif text-md font-semibold text-luxury-dark">124 Luxury Avenue, Suite 500, New York</h4>
              <p className="text-xs text-gray-500 font-light mt-1">Open in Google Maps for directions</p>
            </div>
            {/* Google-like map markers elements */}
            <div className="absolute top-[35%] left-[20%] w-3 h-3 rounded-full bg-blue-400 opacity-60 animate-ping" />
            <div className="absolute top-[60%] left-[80%] w-3 h-3 rounded-full bg-blue-400 opacity-60 animate-ping" />
          </div>
        </div>

      </div>
    </div>
  );
}
