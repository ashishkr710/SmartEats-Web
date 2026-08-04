export interface MenuItemOptionGroup {
  id: string;
  name: string;
  required: boolean;
  options: { name: string; price: number }[];
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  categoryId: string;
  categoryName: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  isAvailable: boolean;
  isPopular?: boolean;
  isVegan?: boolean;
  isGlutenFree?: boolean;
  calories?: number;
  optionGroups?: MenuItemOptionGroup[];
}

export interface MenuCategory {
  id: string;
  name: string;
  restaurantId: string;
}

export interface Restaurant {
  id: string;
  name: string;
  slug: string;
  description: string;
  cuisine: string[];
  rating: number;
  ratingCount: number;
  deliveryTimeMin: number;
  deliveryTimeMax: number;
  deliveryFee: number;
  minOrder: number;
  bannerImage: string;
  logoImage: string;
  address: string;
  phone: string;
  isOpen: boolean;
  featured?: boolean;
  menuCategories: MenuCategory[];
  menuItems: MenuItem[];
}
