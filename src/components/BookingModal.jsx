import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Phone, Mail, Sparkles, CheckCircle2 } from 'lucide-react';
import { services } from '../data/services';

export default function BookingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: ''
  });
  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookedDetails, setBookedDetails] = useState(null);

  useEffect(() => {
    const handleOpen = (e) => {
      setIsOpen(true);
      setIsSuccess(false);
      setErrors({});
      if (e && e.detail && e.detail.serviceName) {
        setFormData(prev => ({ ...prev, service: e.detail.serviceName }));
      }
    };
    window.addEventListener('open-booking-modal', handleOpen);
    return () => window.removeEventListener('open-booking-modal', handleOpen);
  }, []);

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
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-]{8,15}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.service) newErrors.service = 'Please select a service';
    if (!formData.date) {
      newErrors.date = 'Preferred date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = 'Date cannot be in the past';
      }
    }
    if (!formData.time) newErrors.time = 'Preferred time slot is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Generate simulated confirmation
    const confirmationId = `LX-${Math.floor(100000 + Math.random() * 900000)}`;
    const finalDetails = {
      ...formData,
      id: confirmationId,
      timestamp: new Date().toLocaleDateString()
    };

    // Save to localStorage
    const existing = JSON.parse(localStorage.getItem('luxe_appointments') || '[]');
    existing.push(finalDetails);
    localStorage.setItem('luxe_appointments', JSON.stringify(existing));

    setBookedDetails(finalDetails);
    setIsSuccess(true);
    
    // Clear form
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: '',
      date: '',
      time: ''
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-luxury-dark/70 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-xl bg-white shadow-2xl border border-[#C5A880]/30 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Close Button */}
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute right-4 top-4 text-gray-400 hover:text-luxury-rose z-10 p-1.5 transition-colors"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* Modal content */}
        {!isSuccess ? (
          <div className="flex-1 overflow-y-auto p-6 md:p-8">
            <div className="text-center mb-8">
              <span className="inline-block text-xs uppercase tracking-[0.25em] text-luxury-rose font-semibold mb-1">
                Luxury Self-Care
              </span>
              <h2 className="font-serif text-2xl md:text-3xl text-luxury-dark tracking-wide font-medium">
                Reserve An Appointment
              </h2>
              <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-3" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Name */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-luxury-dark font-medium mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full bg-luxury-rose-soft/30 border border-gray-200 py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-luxury-rose focus:bg-white transition-all"
                  />
                </div>
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
              </div>

              {/* Contact Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-luxury-dark font-medium mb-1.5">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(555) 000-0000"
                      className="w-full bg-luxury-rose-soft/30 border border-gray-200 py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-luxury-rose focus:bg-white transition-all"
                    />
                  </div>
                  {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-luxury-dark font-medium mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full bg-luxury-rose-soft/30 border border-gray-200 py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-luxury-rose focus:bg-white transition-all"
                    />
                  </div>
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>
              </div>

              {/* Service Selection */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-luxury-dark font-medium mb-1.5">
                  Select Salon &amp; Spa Service
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full bg-luxury-rose-soft/30 border border-gray-200 py-2.5 px-3 text-sm focus:outline-none focus:border-luxury-rose focus:bg-white transition-all"
                >
                  <option value="">-- Choose a Service --</option>
                  {services.map(s => (
                    <option key={s.id} value={s.name}>
                      {s.name} ({s.price})
                    </option>
                  ))}
                </select>
                {errors.service && <p className="text-xs text-red-500 mt-1">{errors.service}</p>}
              </div>

              {/* Date & Time Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Date */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-luxury-dark font-medium mb-1.5">
                    Preferred Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full bg-luxury-rose-soft/30 border border-gray-200 py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-luxury-rose focus:bg-white transition-all"
                    />
                  </div>
                  {errors.date && <p className="text-xs text-red-500 mt-1">{errors.date}</p>}
                </div>

                {/* Time */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-luxury-dark font-medium mb-1.5">
                    Preferred Time
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full bg-luxury-rose-soft/30 border border-gray-200 py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-luxury-rose focus:bg-white transition-all"
                    >
                      <option value="">Choose a slot</option>
                      <option value="09:00 AM">09:00 AM</option>
                      <option value="10:30 AM">10:30 AM</option>
                      <option value="12:00 PM">12:00 PM</option>
                      <option value="01:30 PM">01:30 PM</option>
                      <option value="03:00 PM">03:00 PM</option>
                      <option value="04:30 PM">04:30 PM</option>
                      <option value="06:00 PM">06:00 PM</option>
                    </select>
                  </div>
                  {errors.time && <p className="text-xs text-red-500 mt-1">{errors.time}</p>}
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-luxury-dark hover:bg-luxury-rose text-white text-xs uppercase tracking-widest py-3.5 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl mt-4"
              >
                Confirm Reservation
              </button>

            </form>
          </div>
        ) : (
          /* SUCCESS SCREEN */
          <div className="flex-1 p-8 text-center flex flex-col justify-center items-center">
            <CheckCircle2 size={56} className="text-luxury-rose animate-bounce mb-4" />
            <h3 className="font-serif text-2xl text-luxury-dark font-semibold mb-2">
              Booking Confirmed!
            </h3>
            <p className="text-sm text-gray-500 max-w-sm mb-6">
              Your luxury appointment has been reserved successfully. We are excited to welcome you!
            </p>

            {/* Ticket Card */}
            <div className="w-full bg-luxury-rose-soft/45 border-2 border-dashed border-[#C5A880]/30 p-6 text-left space-y-3.5 relative rounded-sm">
              <span className="absolute top-2 right-3 text-[10px] tracking-widest text-[#B76E79] font-mono">
                {bookedDetails.id}
              </span>
              
              <div className="border-b border-[#C5A880]/15 pb-2">
                <span className="text-[10px] uppercase tracking-wider text-gray-400">Client</span>
                <p className="text-sm font-semibold text-luxury-dark">{bookedDetails.name}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-400">Service</span>
                  <p className="text-xs font-medium text-luxury-dark">{bookedDetails.service}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-400">Schedule</span>
                  <p className="text-xs font-medium text-luxury-dark">
                    {bookedDetails.date} @ {bookedDetails.time}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-[#C5A880]/15 pt-3 text-xs">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-400">Phone</span>
                  <p className="text-gray-600">{bookedDetails.phone}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-400">Email</span>
                  <p className="text-gray-600 truncate">{bookedDetails.email}</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="mt-8 bg-luxury-dark hover:bg-luxury-rose text-white text-xs uppercase tracking-widest py-3 px-8 transition-colors duration-300 font-semibold"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
