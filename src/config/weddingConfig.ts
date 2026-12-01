export interface WeddingEvent {
  id: string;
  dayKey: 'day1' | 'day2' | 'day3' | 'day4';
  dayLabel: string;
  title: string;
  date: string;
  time: string;
  isoStart: string;
  isoEnd: string;
  floralTheme: string;
  venueSpot: string;
  attire: string;
  swatches: { hex: string; name: string }[];
  description: string;
  accentTone: 'rose' | 'peach' | 'sage' | 'gold' | 'lavender';
  featuredImage?: string;
  featuredCaption?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  caption: string;
}

export interface VenueSpace {
  id: string;
  tag: string;
  name: string;
  description: string;
  capacityOrType: string;
  wing: string;
  image: string;
}

export const weddingConfig = {
  couple: {
    groom: 'Vihaan Patil',
    bride: 'Kavya Sharma',
    groomFirst: 'Vihaan',
    brideFirst: 'Kavya',
    shortNames: 'Vihaan & Kavya',
    monogram: 'V & K',
    families: 'The Patil & Sharma Families',
    eyebrow: 'An Auspicious Blossoming',
    heroSubtitle: 'Our Forever Begins Here',
    invitationQuote:
      '“Like flowers in a sunlit garden, our love continues to bloom. Together with our families, we invite you to share our joy, laughter, and lifelong vows beneath the wisteria arch.”',
  },

  wedding: {
    dateDisplay: '14 March 2027',
    dayOfWeek: 'Sunday',
    countdownTargetISO: '2027-03-14T11:00:00+05:30',
    seasonBadge: 'Spring 2027',
    muhurthamTime: '11:00 AM',
    dressCode: 'Pastel Regalia',
    theme: 'Romantic Floral Garden Wedding',
  },

  venue: {
    name: 'Garden Palace',
    city: 'Belgaum, Karnataka, India',
    shortLocation: 'Garden Palace, Belgaum',
    address: 'Garden Palace Road, Belgaum Cantonment, Belgaum, Karnataka 590001, India',
    // Configurable Google Maps link for the venue
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Garden+Palace+Belgaum+Karnataka+India',
    estateHeadline: 'An Enchanted Botanical Sanctuary',
    estateStory:
      'Nestled amidst manicured rose parterres and heritage stone colonnades, Garden Palace offers an enchanted sanctuary for our sacred union. Hand-carved jharokhas meet fragrant English roses, lavender borders, and candlelit marble fountains.',
    stats: [
      { value: '14 Acres', label: 'Rose Parterres' },
      { value: '3', label: 'Garden Courtyards' },
      { value: 'Gate 2', label: 'Valet Arrival' },
    ],
    travel: [
      {
        mode: 'Belagavi Airport (IXG)',
        duration: '25 Mins',
        details: 'Direct daily flights from Bengaluru, Mumbai, and Delhi with scheduled hospitality transfers.',
      },
      {
        mode: 'Belgaum Railway Station',
        duration: '15 Mins',
        details: 'Well connected via express rail corridors from Bengaluru, Pune, Hubli, and Goa.',
      },
    ],
    hospitalityNote: 'Valet parking and floral buggy transfers available across all garden gates.',
  },

  images: {
    heroArchway: '/images/hero-couple-archway.jpg',
    coupleGarden: '/images/story-couple-garden.jpg',
    venuePalace: '/images/venue-garden-palace.jpg',
    haldiSwing: '/images/event-haldi-swing.jpg',
    mandapLotus: '/images/gallery-mandap-lotus.jpg',
    engagementGarden: '/images/gallery-engagement-garden.jpg',
    watercolorCornerRoses: '/images/watercolor-corner-roses.png',
    watercolorLavenderGarland: '/images/watercolor-lavender-garland.png',
  },

  story: {
    heading: 'Two Hearts, One Blooming Garden',
    subheading: 'The Story of Vihaan & Kavya',
    intro:
      'From a chance conversation beneath monsoon-washed bougainvillea in Bengaluru to sunlit mornings planning a lifetime together, every season has brought us closer to this garden.',
    milestones: [
      {
        year: 'Autumn 2023',
        title: 'First Meeting at the Botanical Conservatory',
        description:
          'What began as a shared appreciation for heirloom art and filter coffee stretched effortlessly past twilight.',
      },
      {
        year: 'Spring 2025',
        title: 'Walks Through Belgaum Hills',
        description:
          'Weekend drives, family lunches filled with laughter, and quiet certainty that home was wherever the other stood.',
      },
      {
        year: 'Winter 2026',
        title: 'The Promise Under Rose Petals',
        description:
          'Surrounded by warm lantern light and blooming garden roses, Vihaan asked Kavya for forever—and she said yes.',
      },
    ],
  },

  events: [
    {
      id: 'engagement',
      dayKey: 'day1',
      dayLabel: '11 Mar',
      title: 'Engagement',
      date: '11 March 2027',
      time: '6:00 PM',
      isoStart: '20270311T180000',
      isoEnd: '20270311T213000',
      floralTheme: 'White Orchids & Blush Lilies',
      venueSpot: 'Rose Lawn & Glass Conservatory',
      attire: 'Pastel Indo-Western & Silks',
      swatches: [
        { hex: '#F5DDE2', name: 'Blush Pink' },
        { hex: '#E5DDF2', name: 'Soft Lavender' },
        { hex: '#FFF9F3', name: 'Warm Ivory' },
        { hex: '#C6A46A', name: 'Muted Gold' },
      ],
      description:
        'A twilight ring exchange soirée as dusk settles over the estate, accompanied by classical sitar melodies and garden toasts.',
      accentTone: 'rose',
      featuredImage: '/images/gallery-engagement-garden.jpg',
      featuredCaption: 'Candlelit Rose Conservatory',
    },
    {
      id: 'haldi',
      dayKey: 'day2',
      dayLabel: '12 Mar',
      title: 'Haldi',
      date: '12 March 2027',
      time: '10:00 AM',
      isoStart: '20270312T100000',
      isoEnd: '20270312T133000',
      floralTheme: 'Marigold, Peach & Fresh Jasmine',
      venueSpot: 'Banyan Courtyard & Floral Jhula',
      attire: 'Soft Peach, Marigold & Ivory',
      swatches: [
        { hex: '#F6D5C1', name: 'Soft Peach' },
        { hex: '#F9D876', name: 'Haldi Gold' },
        { hex: '#FFF9F3', name: 'Mogra White' },
        { hex: '#A7B59A', name: 'Sage Leaf' },
      ],
      description:
        'An auspicious morning of turmeric blessings, joyful petal showers, folk songs, and celebratory revelry around the floral swing.',
      accentTone: 'peach',
      featuredImage: '/images/event-haldi-swing.jpg',
      featuredCaption: 'Sacred Turmeric & Floral Jhula',
    },
    {
      id: 'mehendi',
      dayKey: 'day3',
      dayLabel: '13 Mar',
      title: 'Mehendi',
      date: '13 March 2027',
      time: '4:00 PM',
      isoStart: '20270313T160000',
      isoEnd: '20270313T210000',
      floralTheme: 'English Roses & Sage Foliage',
      venueSpot: 'Mughal Terrace & Fragrance Court',
      attire: 'Sage Green & Dusty Rose',
      swatches: [
        { hex: '#A7B59A', name: 'Sage Green' },
        { hex: '#C98291', name: 'Dusty Rose' },
        { hex: '#F5DDE2', name: 'Blush Pink' },
        { hex: '#51634D', name: 'Botanical Moss' },
      ],
      description:
        'Intricate botanical henna artistry accompanied by acoustic melodies, rosewater spritzers, and sunlit afternoon warmth.',
      accentTone: 'sage',
    },
    {
      id: 'wedding',
      dayKey: 'day4',
      dayLabel: '14 Mar',
      title: 'Wedding',
      date: '14 March 2027',
      time: '11:00 AM',
      isoStart: '20270314T110000',
      isoEnd: '20270314T143000',
      floralTheme: 'Sacred Lotus, Mogra & Blush Roses',
      venueSpot: 'Royal Durbar Mandap Grounds',
      attire: 'Traditional Ivory, Gold & Pastel Silk',
      swatches: [
        { hex: '#FFF9F3', name: 'Warm Ivory' },
        { hex: '#C6A46A', name: 'Antique Gold' },
        { hex: '#F5DDE2', name: 'Blush Silk' },
        { hex: '#C98291', name: 'Dusty Rose' },
      ],
      description:
        'Vedic chants and sacred pheras beneath an open-air floral mandap framed by mogra garlands and tranquil lotus waters.',
      accentTone: 'gold',
      featuredImage: '/images/gallery-mandap-lotus.jpg',
      featuredCaption: 'Open-Air Floral Mandap',
    },
    {
      id: 'reception',
      dayKey: 'day4',
      dayLabel: '14 Mar',
      title: 'Reception',
      date: '14 March 2027',
      time: '7:00 PM',
      isoStart: '20270314T190000',
      isoEnd: '20270314T230000',
      floralTheme: 'Lavender Wisteria & Peonies',
      venueSpot: 'Grand Palace Lawn & Glass Pavilion',
      attire: 'Evening Elegance & Pastel Couture',
      swatches: [
        { hex: '#E5DDF2', name: 'Lavender Mist' },
        { hex: '#C98291', name: 'Dusty Rose' },
        { hex: '#C6A46A', name: 'Champagne Gold' },
        { hex: '#2E2728', name: 'Espresso Velvet' },
      ],
      description:
        'A starlit evening gala beneath illuminated banyan canopies with a celebratory dinner, floral installations, and warm toasts.',
      accentTone: 'lavender',
    },
  ] satisfies WeddingEvent[],

  venueSpaces: [
    {
      id: 'rose-pavilions',
      tag: 'Mandap & Vows',
      name: 'The Rose Pavilions',
      description:
        'Cascading mogra and English rose canopies beside tranquil lotus waters where our sacred Vedic vows unfold.',
      capacityOrType: 'Open-Air Mandap',
      wing: 'East Lawn',
      image: '/images/gallery-mandap-lotus.jpg',
    },
    {
      id: 'conservatory-lawn',
      tag: 'Twilight Soirée',
      name: 'Glass Conservatory & Lawn',
      description:
        'Carved stone arches wrapped in climbing roses and glowing brass lanterns for the Engagement and Reception evening.',
      capacityOrType: 'Garden Lounge',
      wing: 'North Courtyard',
      image: '/images/gallery-engagement-garden.jpg',
    },
    {
      id: 'palace-gardens',
      tag: 'Heritage Grounds',
      name: 'Garden Palace Promenade',
      description:
        'Manicured floral parterres, marble fountains, and heritage colonnades glowing softly at twilight.',
      capacityOrType: '14-Acre Estate',
      wing: 'Main Palace',
      image: '/images/venue-garden-palace.jpg',
    },
  ] satisfies VenueSpace[],

  gallery: [
    {
      id: 'archway-portrait',
      src: '/images/hero-couple-archway.jpg',
      alt: 'Vihaan and Kavya standing beneath a wisteria and blush rose stone archway',
      title: 'Beneath the Wisteria Arch',
      category: 'Couple Portraits',
      caption: 'Vihaan & Kavya in blush pink and ivory wedding couture at the garden conservatory.',
    },
    {
      id: 'lavender-walk',
      src: '/images/story-couple-garden.jpg',
      alt: 'Vihaan and Kavya smiling candidly amidst lavender and blush roses',
      title: 'Laughter in the Rose Garden',
      category: 'Engagement',
      caption: 'A candid afternoon walk surrounded by lavender blossoms and heirloom roses.',
    },
    {
      id: 'haldi-swing',
      src: '/images/event-haldi-swing.jpg',
      alt: 'Joyful couple seated on a marigold and jasmine floral swing during Haldi',
      title: 'Morning of Marigolds',
      category: 'Haldi & Mehendi',
      caption: 'Golden turmeric blessings, jasmine garlands, and joyful smiles on the garden swing.',
    },
    {
      id: 'lotus-mandap',
      src: '/images/gallery-mandap-lotus.jpg',
      alt: 'Open-air floral wedding mandap beside a lotus pond draped in mogra and blush roses',
      title: 'The Sacred Floral Mandap',
      category: 'Ceremony Setting',
      caption: 'Handcrafted floral mandap overlooking the lotus reflection pond at Garden Palace.',
    },
    {
      id: 'conservatory-soiree',
      src: '/images/gallery-engagement-garden.jpg',
      alt: 'Candlelit stone archway and floral tables in a twilight garden terrace',
      title: 'Twilight Conservatory',
      category: 'Reception',
      caption: 'Brass lanterns, pastel blooms, and candlelit tables ready for evening celebrations.',
    },
    {
      id: 'garden-palace',
      src: '/images/venue-garden-palace.jpg',
      alt: 'Garden Palace in Belgaum illuminated at sunset surrounded by rose gardens and fountains',
      title: 'Garden Palace at Dusk',
      category: 'The Venue',
      caption: 'Our wedding estate in Belgaum, Karnataka bathed in warm sunset light and rose blooms.',
    },
  ] satisfies GalleryItem[],

  rsvp: {
    // Configure the couple's WhatsApp number here (country code + number, digits only, no '+' or spaces)
    whatsappNumber: '919845012345',
    whatsappDisplay: '+91 98450 12345',
    messageHeader: 'Wedding RSVP – Vihaan & Kavya',
    maxGuests: 10,
    respondByDate: '15 February 2027',
  },

  footer: {
    closingMessage:
      'With full hearts and grateful families, we look forward to welcoming you into our blooming garden of love.',
    signature: 'Vihaan Patil & Kavya Sharma • 14 March 2027 • Garden Palace, Belgaum',
  },
} as const;
