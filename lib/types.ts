export type ListingType = 'sale' | 'rent';

export type Property = {
  id: string;
  title: string;
  description: string;
  listing_type: ListingType;
  price_usd: number;
  bedrooms: number;
  bathrooms: number;
  area_m2: number;
  address: string;
  city: string;
  image_urls: string[];
  created_at: string;
};

export type VisitRequest = {
  property_id: string;
  full_name: string;
  email: string;
  phone: string;
  visit_date: string;
  visit_time: string;
  notes?: string;
};
