// ========== PEXELS IMAGE HELPER (verified child photography photos) ==========
const px = (id, w, h) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;

// ========== HERO SLIDES (5 child-themed backgrounds) ==========
export const heroSlides = [
  { url: px(3617844, 1600, 900) }, // newborn baby in blue blanket
  { url: px(5791340, 1600, 900) }, // baby sleeping on patterned blanket
  { url: px(7919595, 1600, 900) }, // baby in white knitted shirt
  { url: px(19760290, 1600, 900) }, // hands holding newborn, pink bg
  { url: px(40998, 1600, 900) }, // mother carrying smiling child outdoors
];

export const heroStats = [
  { target: 1200, suffix: "+", label: "Happy Families" },
  { target: 8, suffix: "+", label: "Years of Love" },
  { target: 50, suffix: "K+", label: "Photos Delivered" },
];

// ========== ABOUT ==========
export const aboutImages = {
  img1: px(15352276, 500, 650), // newborn in pink blanket
  img2: px(30829562, 450, 540), // mother holding child outdoors
};

export const aboutFeatures = [
  {
    icon: "fa-camera-retro",
    title: "Natural Light",
    desc: "Soft, dreamy photography using only natural sunlight for that golden glow.",
  },
  {
    icon: "fa-palette",
    title: "Styled Sessions",
    desc: "Curated themes, props, and backdrops that match your vision perfectly.",
  },
  {
    icon: "fa-child",
    title: "Kid-First Approach",
    desc: "We follow their pace, their play, and their personality. No forced smiles.",
  },
];

// ========== GALLERY (10 items — real photos by Frame Fame Capture) ==========
// Images are served from the public/ folder; paths must match public/gallery/ structure.
export const galleryFilters = ["all", "newborn", "outdoor", "family"];

export const galleryItems = [
  {
    id: 1,
    category: "newborn",
    title: "Sleeping Angel",
    img: "/gallery/NewBorn/1Q3A0564.JPG",
    tall: false,
  },
  {
    id: 2,
    category: "newborn",
    title: "Tiny Hands",
    img: "/gallery/NewBorn/1Q3A0574.JPG",
    tall: true,
  },
  {
    id: 3,
    category: "newborn",
    title: "Peaceful Dreams",
    img: "/gallery/NewBorn/1Q3A0968.JPG",
    tall: false,
  },
  {
    id: 4,
    category: "family",
    title: "First Steps",
    img: "/gallery/Family/1Q3A0539.JPG",
    tall: false,
  },
  {
    id: 5,
    category: "outdoor",
    title: "Golden Hour",
    img: "/gallery/outdoor/3.jpg",
    tall: true,
  },
  {
    id: 6,
    category: "outdoor",
    title: "Park Adventures",
    img: "/gallery/outdoor/1.jpg",
    tall: false,
  },
  {
    id: 7,
    category: "outdoor",
    title: "Weekend Stroll",
    img: "/gallery/outdoor/2.jpg",
    tall: false,
  },
  {
    id: 8,
    category: "family",
    title: "Mommy & Me",
    img: "/gallery/Family/1Q3A0709.JPG",
    tall: false,
  },
  {
    id: 9,
    category: "family",
    title: "Family Joy",
    img: "/gallery/Family/1Q3A0712.JPG",
    tall: false,
  },
  {
    id: 10,
    category: "family",
    title: "Together Forever",
    img: "/gallery/Family/1Q3A1133.JPG",
    tall: false,
  },
];

// ========== SERVICES ==========
export const services = [
  {
    id: 1,
    title: "Newborn Session",
    desc: "For babies under 14 days. Includes wraps, props, and parent poses in our cozy studio.",
    img: px(3617844, 500, 280),
    features: [
      "2-3 hour session",
      "25+ edited images",
      "Online gallery",
      "Print-ready files",
    ],
    // price: "₹12,999",
    // priceNote: "starting from",
    // featured: false,
  },
  {
    id: 2,
    title: "Milestone Package",
    desc: "Track every milestone — 3 months, 6 months, first birthday, and cake smash!",
    img: px(5791340, 500, 280),
    features: [
      "4 themed sessions",
      "100+ edited images",
      "Custom photo album",
      "Wall art prints",
    ],
    // price: "₹34,999",
    // priceNote: "complete package",
    // featured: true,
  },
  {
    id: 3,
    title: "Outdoor / Family",
    desc: "Golden hour magic in parks, gardens, or your favourite outdoor location.",
    img: px(30829562, 500, 280),
    features: [
      "1-2 hour session",
      "40+ edited images",
      "Location scouting",
      "Digital download",
    ],
    // price: "₹8,999",
    // priceNote: "starting from",
    // featured: false,
  },
];

// ========== PROCESS ==========
export const processSteps = [
  {
    num: "01",
    title: "Reach Out",
    desc: "Tell us about your little one and your dream session.",
  },
  {
    num: "02",
    title: "Plan & Style",
    desc: "We curate themes, outfits, and props together.",
  },
  {
    num: "03",
    title: "The Session",
    desc: "Relax! We handle the giggles, the mess, and the magic.",
  },
  {
    num: "04",
    title: "Your Gallery",
    desc: "Receive beautifully edited images within 2 weeks.",
  },
];

// ========== TESTIMONIALS ==========
export const testimonials = [
  {
    id: 1,
    text: "They captured our son's personality so perfectly — his mischievous grin, his curious eyes. Every photo feels alive with his energy. Absolutely magical!",
    name: "Priya Sharma",
    role: "Mother of Aarav, 2 yrs",
    avatar: px(3662850, 100, 100),
  },
  {
    id: 2,
    text: "The milestone package was worth every penny. Seeing our daughter's journey from 3 months to her cake smash in one beautiful album — we'll treasure it forever.",
    name: "Rahul & Neha Kapoor",
    role: "Parents of Anaya, 1 yr",
    avatar: px(1222271, 100, 100),
  },
  {
    id: 3,
    text: "We were nervous about the newborn shoot, but they made it so calm. Our baby slept through most of it and the photos are pure perfection.",
    name: "Sneha Desai",
    role: "Mother of twins, 10 days",
    avatar: px(774909, 100, 100),
  },
];

// ========== CONTACT ==========
export const contactInfo = [
  {
    icon: "fa-map-marker-alt",
    title: "Studio Location",
    detail:
      "Infinity, Shastri Nagar Lane 2, Mumbai Suburbs, Mumbai 400053, Maharashtra",
  },
  { icon: "fa-phone-alt", title: "Call Us", detail: "+91 80978 51342" },
  {
    icon: "fa-envelope",
    title: "Email",
    detail: "framefamecapture@outlook.com",
  },
  {
    icon: "fa-clock",
    title: "Working Hours",
    detail: "Mon – Sat: 9 AM – 6 PM",
  },
];

export const socialLinks = [
  {
    icon: "fab fa-instagram",
    url: "https://www.instagram.com/framefamecapture?igsh=dDhzdWtrZHFjbmZw&utm_source=qr",
  },
  { icon: "fab fa-facebook-f", url: "#" },
  {
    icon: "fab fa-pinterest-p",
    url: "https://www.instagram.com/framefamecapture?igsh=dDhzdWtrZHFjbmZw&utm_source=qr",
  },
  { icon: "fab fa-whatsapp", url: "+ 91 80978 51342" },
];

export const sessionOptions = [
  "Newborn Session",
  "Milestone Package",
  "Outdoor / Family Session",
  "Cake Smash",
  "Custom / Other",
];

// ========== NAV & FOOTER ==========
export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Services", href: "#services" },
  { label: "Kind Words", href: "#testimonials" },
];

export const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Packages", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const sessionLinks = [
  "Newborn",
  "Milestones",
  "Cake Smash",
  "Outdoor",
  "Family Portraits",
];

// Popup & CTA images
export const popupImage = px(19760290, 800, 1000); // hands holding newborn
export const ctaImage = px(15352276, 1600, 600); // baby in pink blanket
