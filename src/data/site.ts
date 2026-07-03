import {
  Activity,
  Briefcase,
  CalendarClock,
  Compass,
  Gem,
  Heart,
  HeartHandshake,
  Home,
  Phone,
  ScrollText,
  Sparkles,
  Star,
  Sun,
  type LucideIcon,
} from 'lucide-react'

/* ── Navigation ───────────────────────────────────────────── */
export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Anuj Dhupia', href: '/#about' },
  { label: 'Services', href: '/services' },
  { label: 'Rudranshi Shop', href: '/shop' },
  { label: 'Pricing & Combos', href: '/services#pricing' },
  { label: 'Contact Us', href: '/#contact' },
] as const

/* ── Core pillars (home) ──────────────────────────────────── */
export interface Pillar {
  icon: LucideIcon
  title: string
  desc: string
}
export const CORE_PILLARS: Array<Pillar> = [
  {
    icon: Briefcase,
    title: 'Career & Financial Astrology',
    desc: 'Unlock your true professional potential. Know the right time to switch jobs, launch a business, invest money, or navigate professional stagnation with customized planetary remedies.',
  },
  {
    icon: Heart,
    title: 'Relationship & Family Guidance',
    desc: 'Overcome delays in marriage, resolve marital discord, and build deep harmony. We specialize in intensive Couple Matching Kundali analysis to ensure lifelong compatibility.',
  },
  {
    icon: Activity,
    title: 'Health & Growth Analysis',
    desc: 'Identify planetary periods that affect your physical and mental well-being. Receive spiritual alignments, lifestyle corrections, and energy adjustments to manifest holistic growth.',
  },
  {
    icon: Gem,
    title: 'Gemstone & Rudraksh Consultation',
    desc: 'Gems and Rudraksh are powerful cosmic tools. Your planetary strengths are analyzed to recommend 100% authentic, energized gemstones and specific Mukhi Rudraksh tailored to your aura.',
  },
]

/* ── Headline stats ───────────────────────────────────────── */
export const STATS = [
  { num: '703K+', label: 'Kundali Provided' },
  { num: '100K+', label: 'Accurate Predictions' },
  { num: '15+', label: 'Years of Experience' },
]

/* ── Our Services grid (services page) ────────────────────── */
export interface ServiceCard {
  slug: string
  icon: LucideIcon
  title: string
  blurb: string
}
export const OUR_SERVICES: Array<ServiceCard> = [
  {
    slug: 'personalized-kundali',
    icon: ScrollText,
    title: 'Personalized Kundali',
    blurb:
      '15+ years of Career, Business, Money, Health, Love & Marriage prediction in one detailed report.',
  },
  {
    slug: 'call-consultation',
    icon: Phone,
    title: 'Call Consultation',
    blurb:
      'Astrology call consultation to get an instant and accurate solution for your problems in just a few minutes of talk.',
  },
  {
    slug: 'horoscope',
    icon: Sun,
    title: 'Horoscope',
    blurb:
      'A brief about the positions of planets, stars and the moon during a particular event of significance.',
  },
  {
    slug: 'dob-analysis',
    icon: CalendarClock,
    title: 'DOB Analysis',
    blurb:
      'Reveal the formula for life success with a DOB Analysis report. Your date of birth holds the answers to life’s questions.',
  },
  {
    slug: 'kundli-matching',
    icon: HeartHandshake,
    title: 'Kundli Matching',
    blurb:
      'Detailed compatibility, Guna Milan, Dosha analysis and remedies to ensure a harmonious, lifelong match.',
  },
  {
    slug: 'vastu-consultation',
    icon: Compass,
    title: 'Vastu Consultation',
    blurb:
      'Complete Vastu for your home, office or commercial buildings to harmonize energy and invite prosperity.',
  },
  {
    slug: 'numerology',
    icon: Sparkles,
    title: 'Numerology',
    blurb:
      'A belief system that assigns mystical and symbolic meanings to numbers, influencing various aspects of life.',
  },
  {
    slug: 'varsh-phal',
    icon: Star,
    title: 'Varsh Phal',
    blurb:
      'An astrological forecast providing insights into the general trends and opportunities likely over the coming year.',
  },
  {
    slug: 'lal-kitab',
    icon: ScrollText,
    title: 'Lal Kitab',
    blurb:
      'Astrological practices rooted in ancient Indian astrology — a unique set of remedies and rituals for planetary afflictions.',
  },
  {
    slug: 'vastu-home',
    icon: Home,
    title: 'Vastu Home',
    blurb:
      'An on-site assessment of energy flow and spatial arrangement of a building according to Vastu Shastra.',
  },
  {
    slug: 'vastu-online',
    icon: Compass,
    title: 'Vastu Online',
    blurb:
      'Remote Vastu Shastra guidance focused on harmonizing energies within spaces to enhance well-being.',
  },
]

/* ── Service detail pages ─────────────────────────────────── */
export interface ServiceDetail {
  title: string
  price: string
  tagline: string
  overview: string
  features: Array<string>
}
export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  'personalized-kundali': {
    title: 'Personalized Kundali (Astrology)',
    price: '₹21,000',
    tagline: 'A complete life blueprint drawn from your birth chart.',
    overview:
      'An in-depth, personalized analysis of your birth chart covering every major area of life, with precise remedial solutions you can act on.',
    features: [
      'Personalized Kundli analysis',
      'Dasha & Transit analysis',
      'Career & Finance report',
      'Marriage & Relationships analysis',
      'Health & Longevity overview',
      'Children & Family guidance',
      'Property & Vehicle yogas',
      'Foreign travel / settlement',
      'Business & Partnership analysis',
      'Dosha identification & remedies',
      'Gemstone recommendation',
    ],
  },
  'call-consultation': {
    title: 'Call Consultation',
    price: '₹7,100',
    tagline: 'Instant, accurate guidance — just a phone call away.',
    overview:
      'Connect directly for a focused consultation and get clear, accurate solutions to your most pressing questions in minutes. Available on audio or video call.',
    features: [
      'Audio Call Consultation (30 Minutes) — ₹7,100',
      'Video Call Consultation (30 Minutes) — ₹9,100',
      'Instant remedies for urgent concerns',
      'Career, money, marriage & health questions',
      'Follow-up remedy guidance',
    ],
  },
  horoscope: {
    title: 'Horoscope (Rashifal)',
    price: '₹1,100',
    tagline: 'Know the cosmic weather shaping your day, month and year.',
    overview:
      'Your horoscope is a snapshot of the positions of planets, stars and the moon. Receive a personalized reading of the trends and opportunities ahead for your Rashi.',
    features: [
      'Daily, monthly & yearly trends',
      'Planetary transit highlights',
      'Lucky days, colours & numbers',
      'Auspicious timing (Muhurat) guidance',
      'Caution periods & simple remedies',
    ],
  },
  'dob-analysis': {
    title: 'DOB Analysis',
    price: '₹5,100',
    tagline: 'Your date of birth holds the answers to life’s questions.',
    overview:
      'A focused analysis built entirely around your date of birth, revealing the formula for success across the key areas of your life.',
    features: [
      'Core personality & life-path reading',
      'Strength & challenge periods',
      'Career & financial direction',
      'Relationship compatibility pointers',
      'Practical, easy-to-follow remedies',
    ],
  },
  'kundli-matching': {
    title: 'Kundli Matching',
    price: '₹15,000',
    tagline: 'Ensure lifelong compatibility before you say yes.',
    overview:
      'A detailed compatibility study of both partners’ charts so two families can move forward with complete clarity and confidence.',
    features: [
      'Detailed birth chart analysis of both partners',
      'Guna Milan (Ashtakoot score) with explanation',
      'Mangal Dosha analysis',
      'Nadi Dosha analysis',
      'Planetary compatibility (Moon, Venus, Mars, etc.)',
      'Emotional, financial and physical compatibility insights',
      'Remedies and suggestions for low match scores',
      'Muhurat (auspicious date) suggestions for engagement / marriage',
    ],
  },
  'vastu-consultation': {
    title: 'Vastu Consultation',
    price: '₹1,00,000',
    tagline: 'Align your space with the natural flow of energy.',
    overview:
      'Comprehensive Vastu guidance for homes, offices and commercial buildings — non-destructive corrections that restore harmony and invite prosperity.',
    features: [
      'Remote consultations for Vastu corrections and enhancements',
      'Comprehensive guidance for new construction projects',
      'Customized remedies for Vastu-related issues in properties',
      'Detailed Vastu analysis for harmony and positive energy flow',
      'Personalized assessments for homes and workplaces',
    ],
  },
  numerology: {
    title: 'Numerology',
    price: '₹11,000',
    tagline: 'Decode the hidden influence of numbers in your life.',
    overview:
      'A complete numerology profile that aligns your name, dates and numbers to attract luck and remove friction from daily life.',
    features: [
      'Life Path, Destiny and Personality number calculation',
      'Name correction (if needed) using numerology principles',
      'Compatibility with birth date and name',
      'Lucky days, dates, years, numbers and colours',
      'Mobile number, vehicle number and house number compatibility',
    ],
  },
  'varsh-phal': {
    title: 'Varsh Phal (Annual Forecast)',
    price: '₹7,100',
    tagline: 'A clear forecast of the year ahead.',
    overview:
      'An annual astrological forecast that maps the major trends and opportunities likely to unfold over the course of your year.',
    features: [
      'Year-ahead planetary overview',
      'Month-by-month opportunity windows',
      'Career, finance & relationship trends',
      'Caution periods and protective remedies',
      'Auspicious dates for key decisions',
    ],
  },
  'lal-kitab': {
    title: 'Lal Kitab Remedies',
    price: '₹9,100',
    tagline: 'Simple, powerful remedies rooted in ancient wisdom.',
    overview:
      'A set of astrological practices rooted in ancient Indian astrology — unique, low-cost remedies and rituals to address planetary afflictions.',
    features: [
      'Lal Kitab chart analysis',
      'Identification of planetary afflictions',
      'Simple household remedies & totkas',
      'Debt, obstacle and karmic-blockage solutions',
      'Step-by-step remedy schedule',
    ],
  },
  'vastu-home': {
    title: 'Vastu Home (Site Visit)',
    price: 'Starting from ₹71,000',
    tagline: 'A complete on-site energy audit of your space.',
    overview:
      'An on-site Vastu visit assessing the energy flow and spatial arrangement of your building according to Vastu Shastra, with practical corrections.',
    features: [
      'On-site directional (Dosha) inspection',
      'Energy-flow and zoning assessment',
      'Non-destructive correction plan',
      'Room-by-room recommendations',
      'Follow-up support after implementation',
    ],
  },
  'vastu-online': {
    title: 'Vastu Online',
    price: '₹25,000',
    tagline: 'Expert Vastu guidance from anywhere in the world.',
    overview:
      'Remote Vastu Shastra consultation that harmonizes the energies within your space to enhance well-being — using your floor plan and photographs.',
    features: [
      'Floor-plan based remote analysis',
      'Directional correction recommendations',
      'Energy-enhancement remedies',
      'Guidance for homes & workplaces',
      'Online review session included',
    ],
  },
}

/* ── Official rate list (pricing) ─────────────────────────── */
export const RATE_LIST = [
  {
    name: 'Premium Analysis & Computerised Kundali',
    price: '₹21,000',
    desc: 'In-depth planetary analysis, Mahadasha interpretations and precise remedial solutions.',
  },
  {
    name: 'Handwritten Lifetime Mahakundali',
    price: '₹51,000',
    desc: 'A premium, lifelong asset — hand-drafted, meticulous evaluation of every planet, major life turning points and secret, highly effective remedies. (Requires a mandatory processing time of 15 to 21 days.)',
  },
  {
    name: 'Commercial Space / Factory / Office Vastu Audit',
    price: 'Starting from ₹71,000',
    desc: 'Specialized energy audits to boost business growth, improve cash flow and enhance productivity in workspace environments.',
  },
]

export const CONSULTATION_MODES = [
  { name: 'Audio Call Consultation (30 Minutes)', price: '₹7,100' },
  { name: 'Video Call Consultation (30 Minutes)', price: '₹9,100' },
  { name: 'One-on-One Personal Meeting', price: '₹11,000' },
]

/* ── Super value combos ───────────────────────────────────── */
export interface Combo {
  slug: string
  title: string
  price: string
  features: Array<string>
}
export const COMBOS: Array<Combo> = [
  {
    slug: 'kundli-matching',
    title: 'Kundli Matching',
    price: '₹15,000',
    features: [
      'Detailed birth chart analysis of both partners',
      'Guna Milan (Ashtakoot score) with explanation',
      'Mangal Dosha analysis',
      'Nadi Dosha analysis',
      'Planetary compatibility (Moon, Venus, Mars)',
      'Emotional, financial & physical compatibility insights',
      'Remedies for low match scores',
      'Muhurat suggestions for engagement / marriage',
    ],
  },
  {
    slug: 'personalized-kundali',
    title: 'Astrology',
    price: '₹21,000',
    features: [
      'Personalized Kundli analysis',
      'Dasha & Transit analysis',
      'Career & Finance report',
      'Marriage & Relationships analysis',
      'Health & Longevity overview',
      'Children & Family guidance',
      'Property & Vehicle yogas',
      'Business & Partnership analysis',
      'Dosha identification & remedies',
      'Gemstone recommendation',
    ],
  },
  {
    slug: 'numerology',
    title: 'Numerology',
    price: '₹11,000',
    features: [
      'Life Path, Destiny & Personality number',
      'Name correction using numerology principles',
      'Compatibility with birth date and name',
      'Lucky days, dates, years, numbers & colours',
      'Mobile, vehicle & house number compatibility',
    ],
  },
  {
    slug: 'vastu-consultation',
    title: 'Vastu',
    price: '₹1,00,000',
    features: [
      'Remote consultations for Vastu corrections',
      'Guidance for new construction projects',
      'Customized remedies for Vastu issues',
      'Detailed analysis for positive energy flow',
      'Personalized assessments for homes & workplaces',
    ],
  },
]

/* ── Shop ─────────────────────────────────────────────────── */
export interface ShopItem {
  icon: LucideIcon
  title: string
  desc: string
  price: string
}
export const SHOP_ITEMS: Array<ShopItem> = [
  {
    icon: Sparkles,
    title: 'Sacred Nepali Rudraksh',
    desc: '1 Mukhi to 14 Mukhi, Gauri Shankar & Ganesh Rudraksh — energized and supplied with a lab authenticity certificate.',
    price: 'From ₹1,100',
  },
  {
    icon: Gem,
    title: 'Planetary Gemstones',
    desc: '100% natural Ruby (Manik), Yellow Sapphire (Pukhraj), Blue Sapphire (Neelam) & Emerald (Panna), tailored to your chart.',
    price: 'From ₹5,100',
  },
  {
    icon: Compass,
    title: 'Vastu Energy Correctors',
    desc: 'Customized brass pyramids, energy helixes and crystal grids to correct directional doshas in your home or office.',
    price: 'From ₹2,100',
  },
]

/* ── Testimonials ─────────────────────────────────────────── */
export const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    location: 'Jaipur, Rajasthan',
    text: 'The career remedies changed everything for me. Within months I received the promotion I had been waiting years for. The guidance was precise and genuinely caring.',
  },
  {
    name: 'Rahul Mehta',
    location: 'Delhi',
    text: 'Our Kundli matching session was incredibly detailed. Every doubt our families had was answered with clarity. We are now happily married.',
  },
  {
    name: 'Anjali Verma',
    location: 'Mumbai, Maharashtra',
    text: 'The Vastu audit of our new home was non-destructive and practical. The positive shift in energy and peace at home has been remarkable.',
  },
]

/* ── Journal ──────────────────────────────────────────────── */
export const JOURNAL = [
  {
    title: 'Understanding Your Mahadasha Periods',
    date: 'June 2026',
    excerpt:
      'How the planetary periods in your chart quietly shape the timing of major life events — and how to prepare for them.',
  },
  {
    title: 'Vastu Tips for a Prosperous Home',
    date: 'May 2026',
    excerpt:
      'Simple, non-destructive corrections you can make today to improve the flow of positive energy in your living space.',
  },
  {
    title: 'Choosing the Right Rudraksh for You',
    date: 'April 2026',
    excerpt:
      'A practical guide to selecting an authentic Mukhi Rudraksh aligned with your planetary strengths and intentions.',
  },
]

/* ── Horoscope signs ──────────────────────────────────────── */
export const ZODIAC_SIGNS = [
  { name: 'Aries', hindi: 'Mesh', symbol: '♈' },
  { name: 'Taurus', hindi: 'Vrishabh', symbol: '♉' },
  { name: 'Gemini', hindi: 'Mithun', symbol: '♊' },
  { name: 'Cancer', hindi: 'Kark', symbol: '♋' },
  { name: 'Leo', hindi: 'Simha', symbol: '♌' },
  { name: 'Virgo', hindi: 'Kanya', symbol: '♍' },
  { name: 'Libra', hindi: 'Tula', symbol: '♎' },
  { name: 'Scorpio', hindi: 'Vrishchik', symbol: '♏' },
  { name: 'Sagittarius', hindi: 'Dhanu', symbol: '♐' },
  { name: 'Capricorn', hindi: 'Makar', symbol: '♑' },
  { name: 'Aquarius', hindi: 'Kumbh', symbol: '♒' },
  { name: 'Pisces', hindi: 'Meen', symbol: '♓' },
]

/* ── Contact details ──────────────────────────────────────── */
export const CONTACT = {
  email: 'Rudranshiastrology@gmail.com',
  phone: '+91 95301 71919',
  phoneRaw: '919530171919',
  address:
    'Near Indu Hospital, Old Bus Stand, Fauz Ka Mohalla, Jhunjhunu, Rajasthan 333001',
}

/* Options used by booking + registration forms */
export const SERVICE_OPTIONS = [
  'Personalized Kundali (Astrology) — ₹21,000',
  'Premium Analysis & Computerised Kundali — ₹21,000',
  'Handwritten Lifetime Mahakundali — ₹51,000',
  'Kundli Matching — ₹15,000',
  'Numerology — ₹11,000',
  'DOB Analysis — ₹5,100',
  'Horoscope (Rashifal) — ₹1,100',
  'Varsh Phal — ₹7,100',
  'Lal Kitab Remedies — ₹9,100',
  'Vastu Online — ₹25,000',
  'Vastu Home / Site Visit — from ₹71,000',
  'Commercial / Office Vastu Audit — from ₹71,000',
  'Vastu Consultation — ₹1,00,000',
]

export const CONSULTATION_OPTIONS = [
  'Audio Call Consultation (30 Mins) — ₹7,100',
  'Video Call Consultation (30 Mins) — ₹9,100',
  'One-on-One Personal Office Meeting — ₹11,000',
  'Site Visit (Vastu Audit)',
]
