import 'server-only';
import { MOCK_VENDORS, MOCK_ORDERS, MOCK_SUBSCRIPTIONS } from './mock-data';
import type { Order, Subscription, Vendor } from './types';

// Simulate a network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function getVendors(): Promise<Vendor[]> {
  await delay(500);
  return MOCK_VENDORS;
}

export async function getVendorById(id: string): Promise<Vendor | undefined> {
  await delay(300);
  return MOCK_VENDORS.find(v => v.id === id);
}

export async function getOrdersForUser(userId: string): Promise<Order[]> {
  await delay(700);
  return MOCK_ORDERS.filter(o => o.userId === userId);
}

export async function getOrdersForVendor(vendorId: string): Promise<Order[]> {
    await delay(700);
    return MOCK_ORDERS.filter(o => o.vendorId === vendorId);
}

export async function getSubscriptionsForUser(userId: string): Promise<Subscription[]> {
  await delay(600);
  return MOCK_SUBSCRIPTIONS.filter(s => s.userId === userId);
}
