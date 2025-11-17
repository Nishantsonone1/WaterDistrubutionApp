import type { Vendor, Order, Subscription, User } from './types';

export const MOCK_USER: User = {
  id: 'user_1',
  email: 'test.user@jaljeevan.com',
  name: 'Test User',
  address: '123 Main St, Anytown, USA',
  lat: 28.6139,
  lng: 77.2090,
  role: 'customer',
};

export const MOCK_VENDOR_USER: User = {
  id: 'user_2',
  email: 'vendor@gangajal.com',
  name: 'Ganga Jal Services',
  address: 'Shop 5, Market Complex',
  lat: 28.61,
  lng: 77.22,
  role: 'vendor',
  vendorId: 'vendor_2'
}

export const MOCK_VENDORS: Vendor[] = [
  {
    id: 'vendor_1',
    name: 'Aqua Pure Water Supply',
    price_per_can: 25,
    address: '10, Industrial Area, Near Metro Station',
    latitude: 28.62,
    longitude: 77.21,
    contact: '9876543210',
    rating: 4.5,
    reviews: ['Great service!', 'Always on time.'],
    delivery_time_estimate: '30-45 mins',
  },
  {
    id: 'vendor_2',
    name: 'Ganga Jal Services',
    price_per_can: 30,
    address: 'Shop 5, Market Complex',
    latitude: 28.61,
    longitude: 77.22,
    contact: '9988776655',
    rating: 4.8,
    reviews: ['Very reliable.', 'Pure water, good taste.'],
    delivery_time_estimate: '20-30 mins',
  },
  {
    id: 'vendor_3',
    name: 'Himalayan Drops',
    price_per_can: 28,
    address: '25, Commercial Road',
    latitude: 28.63,
    longitude: 77.20,
    contact: '9123456789',
    rating: 4.2,
    reviews: ['Good, but sometimes late.'],
    delivery_time_estimate: '45-60 mins',
  },
  {
    id: 'vendor_4',
    name: 'Daily Water Needs',
    price_per_can: 22,
    address: '15, Residential Colony',
    latitude: 28.60,
    longitude: 77.19,
    contact: '9000011111',
    rating: 4.0,
    delivery_time_estimate: '35-50 mins',
  },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'order_1',
    userId: 'user_1',
    vendorId: 'vendor_2',
    vendorName: 'Ganga Jal Services',
    quantity: 2,
    totalPrice: 60,
    orderDate: '2023-10-26',
    status: 'Delivered',
    deliveryAddress: '123 Main St, Anytown, USA',
  },
  {
    id: 'order_2',
    userId: 'user_1',
    vendorId: 'vendor_1',
    vendorName: 'Aqua Pure Water Supply',
    quantity: 3,
    totalPrice: 75,
    orderDate: '2023-10-20',
    status: 'Delivered',
    deliveryAddress: '123 Main St, Anytown, USA',
  },
   {
    id: 'order_3',
    userId: 'user_1',
    vendorId: 'vendor_2',
    vendorName: 'Ganga Jal Services',
    quantity: 1,
    totalPrice: 30,
    orderDate: new Date().toISOString(),
    status: 'Pending',
    deliveryAddress: '456 Oak Ave, Othertown, USA',
  }
];

export const MOCK_SUBSCRIPTIONS: Subscription[] = [
  {
    id: 'sub_1',
    userId: 'user_1',
    vendorId: 'vendor_3',
    vendorName: 'Himalayan Drops',
    plan: 'weekly',
    cansPerDelivery: 2,
    schedule: ['Monday', 'Friday'],
    startDate: '2023-10-01',
    isActive: true,
  },
];
