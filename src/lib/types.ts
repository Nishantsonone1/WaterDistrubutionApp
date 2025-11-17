export interface User {
  id: string;
  email: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  role: 'customer' | 'vendor';
  vendorId?: string;
}

export interface Vendor {
  id: string;
  name:string;
  price_per_can: number;
  address: string;
  latitude: number;
  longitude: number;
  contact: string;
  rating: number;
  reviews?: string[];
  delivery_time_estimate: string;
}

export interface Order {
  id: string;
  userId: string;
  vendorId: string;
  vendorName: string;
  quantity: number;
  totalPrice: number;
  orderDate: string;
  status: 'Pending' | 'Delivered' | 'Cancelled';
  deliveryAddress: string;
}

export type SubscriptionPlan = 'weekly' | 'bi-weekly' | 'monthly';

export interface Subscription {
  id: string;
  userId: string;
  vendorId: string;
  vendorName: string;
  plan: SubscriptionPlan;
  cansPerDelivery: number;
  schedule: string[];
  startDate: string;
  isActive: boolean;
}
