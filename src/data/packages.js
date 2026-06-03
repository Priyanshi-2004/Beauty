export const packages = [
  {
    id: 'basic-package',
    name: 'Basic Beauty Package',
    price: '120',
    description: 'Perfect for regular maintenance and a quick glow-up.',
    features: [
      'Classic Manicure & Pedicure',
      'Hydrating Hair Spa Treatment',
      'Express Radiance Facial',
      'Eyebrow Threading & Shaping',
      'Complimentary Herbal Tea & Coffee'
    ],
    isPopular: false,
    ctaText: 'Book Basic'
  },
  {
    id: 'premium-package',
    name: 'Premium Beauty Package',
    price: '250',
    description: 'Our most popular rejuvenation and beauty styling package.',
    features: [
      'Luxury Spa Manicure & Pedicure',
      'Deep Conditioning Hair Spa + Styled Trim',
      'Advanced Vitamin C Glow Facial',
      'Party Makeup OR Designer Hair Styling',
      'Full Arms & Legs Organic Waxing',
      'Personalized Hair & Skincare Consultation'
    ],
    isPopular: true,
    ctaText: 'Book Premium'
  },
  {
    id: 'luxury-bridal-package',
    name: 'Luxury Bridal Package',
    price: '599',
    description: 'The ultimate royal treatment for brides-to-be, spread across two sessions.',
    features: [
      'Premium HD/Airbrush Bridal Makeup & Lashes',
      'Bridal Hair Styling & Veil/Dupatta Setting',
      'Gold Radiance Facial & Skin Polishing',
      'Signature Spa Pedicure & Custom Gel Nail Art',
      'Trial Makeup & Hair Styling (Pre-wedding)',
      'Access to Bridal Dressing Suite & Champagne Service'
    ],
    isPopular: false,
    ctaText: 'Book Bridal Package'
  }
];

export const packageComparison = {
  headers: ['Features', 'Basic Package', 'Premium Package', 'Luxury Bridal'],
  features: [
    { name: 'Style Consultation', basic: 'Standard', premium: 'Advanced', luxury: '1-on-1 Personalized' },
    { name: 'Mani-Pedi Type', basic: 'Classic', premium: 'Luxury Spa', luxury: 'Luxury + Custom Nail Art' },
    { name: 'Hair Treatment', basic: 'Hydrating Spa', premium: 'Deep Nourishing Spa', luxury: 'Therapeutic + Professional Cut' },
    { name: 'Facial Service', basic: 'Express Glow', premium: 'Vitamin C Radiance', luxury: '24K Gold Skin Polish' },
    { name: 'Makeup & Hair Styling', basic: 'Not Included', premium: 'Party Makeup OR Hair Design', luxury: 'Bridal HD/Airbrush & Hair Set' },
    { name: 'Pre-wedding Trial', basic: 'Not Included', premium: 'Not Included', luxury: 'Included (Full Trial)' },
    { name: 'Salon Lounge Access', basic: 'Lobby', premium: 'VIP Lounge', luxury: 'Private Bridal Suite' },
    { name: 'Beverage Selection', basic: 'Tea & Coffee', premium: 'Fruit Smoothies & Mocktails', luxury: 'Champagne & Gourmet Appetizers' }
  ]
};
