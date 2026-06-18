import { MenuItem, Testimonial, GalleryItem } from "./types";

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // Breakfast Specials
  {
    id: "b1",
    name: "Classic Silk Route Royal Thali Breakfast",
    description: "Fluffy artisanal ghee roast Masala Dosa served with traditional stone-ground coconut chutney, tang-rich sambar, and a premium saffron-infused Kesari Bhat.",
    price: "₹245",
    category: "Breakfast",
    isVeg: true,
    isPopular: true
  },
  {
    id: "b2",
    name: "Hills & Valleys Avocado Poached Egg",
    description: "Toasted zero-yeast organic sourdough base, smashed Hass avocado, perfectly poached organic farm egg, dusted with premium Himalayan pink salt, truffle glaze, and edible microgreens.",
    price: "₹380",
    category: "Breakfast",
    isVeg: false,
    isPopular: true
  },
  {
    id: "b3",
    name: "Sourdough French Toast with Berry Compote",
    description: "Velvety egg-dipped brioche toast golden-glazed in wild forest honey, topped with an organic raspberry-blueberry reduction and a dollop of fresh vanilla-bean whipped cream.",
    price: "₹295",
    category: "Breakfast",
    isVeg: false
  },

  // Lunch Specials
  {
    id: "l1",
    name: "The Grand Pune Corporate Thali (Veg)",
    description: "A complete office meal: Premium paneer butter masala, rich slow-cooked dal makhani, seasonal aromatic subz, saffron-infused long grain basmati rice, flaky tandoori laccha paratha, and high-end anguri gulab jamun.",
    price: "₹320",
    category: "Lunch",
    isVeg: true,
    isPopular: true
  },
  {
    id: "l2",
    name: "Smoked Awadhi Chicken Dum Biryani",
    description: "Tender antibiotic-free spring chicken slow-layered with hand-picked basmati, aged saffron, caramelized onions, cardamoms, and char-sealed in clay pots. Served with burrani raita.",
    price: "₹395",
    category: "Lunch",
    isVeg: false,
    isPopular: true
  },
  {
    id: "l3",
    name: "Mediterranean Quinoa & Grilled Paneer Bowl",
    description: "A nutritious blend of sprouted tri-color organic quinoa, fire-grilled cottage cheese steaks, dynamic house basil pesto, organic olives, roasted bell peppers, and fresh pomegranate kernels.",
    price: "₹340",
    category: "Lunch",
    isVeg: true
  },

  // Dinner Specials
  {
    id: "d1",
    name: "Mughlai Shahi Paneer Pasanda & Naan",
    description: "Layered premium paneer wheels stuffed with artisanal dry fruits, simmered in a rich ivory white cashew-nut gravy. Served with a premium butter garlic naan.",
    price: "₹390",
    category: "Dinner",
    isVeg: true,
    isPopular: true
  },
  {
    id: "d2",
    name: "Silk Route Double-Cooked Lamb Rogan Josh",
    description: "SubLime tender prime-cut lamb slow-cooked for 12 hours in traditional Kashmiri dry-red chilies, flavored with wild mountain herbs, served alongside aromatic jeera rice.",
    price: "₹495",
    category: "Dinner",
    isVeg: false,
    isPopular: true
  },
  {
    id: "d3",
    name: "The Hinjewadi Executive Dinner Combo",
    description: "A chef-inspired clean balanced platter combining custom wok-tossed premium chili garlic paneer/chicken, vegetable flat noodles, and golden crystal spring rolls.",
    price: "₹360",
    category: "Dinner",
    isVeg: true
  },

  // Chef Specials
  {
    id: "c1",
    name: "Himalayan Truffle Saffron Malai Kofta",
    description: "Grated organic ricotta dumplings infused with fresh Himalayan black truffle zest, simmered in a luscious slow-cooked saffron gravy and edible real gold leaf garnish.",
    price: "₹450",
    category: "Chef Special",
    isVeg: true,
    isPopular: true
  },
  {
    id: "c2",
    name: "Slow-Braised Royal Butter Chicken (Nostalgia Edition)",
    description: " Vivek's custom signature chicken dish: Charcoal-smoked clay oven chicken chunks cooked recursively in fresh vine-tomato velvet reduction, double butter, and premium kasuri methi extracts.",
    price: "₹465",
    category: "Chef Special",
    isVeg: false,
    isPopular: true
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "The Royal Pune Breakfast Thali",
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=800",
    description: "Ghee roast dosa, stone-ground coconut chutney, and organic single-origin filter kaapi."
  },
  {
    id: "g2",
    title: "Hass Avocado Poached Egg Sourdough",
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800",
    description: "Toasted real artisan sourdough base, creamy Hass avocado pulp, poaches of organic golden cage-free egg."
  },
  {
    id: "g3",
    title: "Executive Culinary Lunch Thali",
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=800",
    description: "Selection of hand-pounded organic Indian curries, fresh wholewheat rotis, and aged basmati."
  },
  {
    id: "g4",
    title: "Awadhi Claypot Chicken Dum Biryani",
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=800",
    description: "Dum-sealed overnight-marianted basmati blend infused with real saffron essence."
  },
  {
    id: "g5",
    title: "Luxury Corporate Buffet Operations",
    category: "Corporate Catering",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800",
    description: "Seamless hot-buffet setups under maximum thermal control for premium multinational boardrooms in Phase 3."
  },
  {
    id: "g6",
    title: "Hand-crafted Canapé Selection",
    category: "Special Events",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800",
    description: "Artisanal custom appetizers served with visual panache for high-end birthday events and anniversaries."
  },
  {
    id: "g7",
    title: "Artisanal Dessert Assortments",
    category: "Chef Specials",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800",
    description: "Modern fusion of chocolate glazed premium gateaus with traditional saffron cardamoms glaze."
  },
  {
    id: "g8",
    title: "Gourmet Active Nourish Salad Bowls",
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800",
    description: "Clean organic greens, roasted seeds, house basil and extra virgin cold-pressed olive oils."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Rohan Malhotra",
    role: "Senior HR Lead, Cognizant Pune",
    rating: 5,
    review: "Silk Route Diner transformed our quarterly corporate town hall. Catering for 350+ executives was executed with clockwork precision, elite glass-paneled styling, and the hot food tasted phenomenally fresh!",
    avatar: "RM"
  },
  {
    id: "t2",
    name: "Prerna Deshmukh",
    role: "Working Professional, Phase 3 Co-living",
    rating: 5,
    review: "As a busy tech lead in Hinjewadi, I have been using their lunch and dinner subscription delivery. The taste is incredibly premium, light on the stomach, and very hygienic. Vivek's team is extraordinarily reliable!",
    avatar: "PD"
  },
  {
    id: "t3",
    name: "Aditya Hegde",
    role: "VP Operations, Tech Mahindra",
    rating: 5,
    review: "The Himalayan Truffle Malai Kofta is an absolute masterpiece! We regular order special lunches for our premium client visits. Silk Route Diner represents the absolute gold standard of catering in Pune.",
    avatar: "AH"
  }
];
