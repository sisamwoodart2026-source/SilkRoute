export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string; // e.g., "₹180"
  category: "Breakfast" | "Lunch" | "Dinner" | "Chef Special";
  isVeg: boolean;
  isPopular?: boolean;
}

export interface Inquiry {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  numberOfGuests: number;
  date: string;
  message: string;
  timestamp: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  review: string;
  avatar: string; // placeholder text or initial letters
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Breakfast" | "Lunch" | "Dinner" | "Corporate Catering" | "Special Events" | "Chef Specials";
  image: string;
  description: string;
}
