'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import { MOCK_VENDOR_USER } from './mock-data';

// Mock server actions for demonstration purposes.
// In a real app, you would interact with Firebase here.

export type FormState = {
  message: string;
  success: boolean;
  errors?: Record<string, string[] | undefined>;
  role?: 'customer' | 'vendor';
};

const loginSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
});

export async function loginAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = loginSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // Simulate network latency
  await new Promise(res => setTimeout(res, 1000));
  
  // Differentiate between vendor and customer
  const role = validatedFields.data.email === MOCK_VENDOR_USER.email ? 'vendor' : 'customer';

  // Simulate a successful login
  // In a real app, you'd set a session cookie here.
  // The client-side useAuth hook will handle the redirect.
  return { message: 'Login successful!', success: true, role };
}

const signupSchema = z
  .object({
    name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
    email: z.string().email({ message: 'Please enter a valid email.' }),
    password: z
      .string()
      .min(6, { message: 'Password must be at least 6 characters.' }),
    confirmPassword: z.string(),
    address: z.string().min(5, { message: 'Address is required.' }),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

export async function signupAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = signupSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // Simulate network latency
  await new Promise(res => setTimeout(res, 1000));

  // Simulate a successful signup
  return { message: 'Signup successful!', success: true, role: 'customer' };
}

const vendorSignupSchema = z.object({
    name: z.string().min(3, { message: 'Shop name is required.' }),
    email: z.string().email({ message: 'Please enter a valid email.' }),
    contact: z.string().regex(/^\d{10}$/, { message: 'Enter a valid 10-digit phone number.' }),
    password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
    confirmPassword: z.string(),
    address: z.string().min(10, { message: 'Please enter a full address.' }),
    price_per_can: z.coerce.number().positive({ message: 'Price must be positive.' }),
    delivery_time_estimate: z.string().min(3, { message: 'Please provide a delivery estimate.'}),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

export async function vendorSignupAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = vendorSignupSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data. Please check all fields.',
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // In a real application, you would:
  // 1. Create a user in Firebase Auth with the email and password.
  // 2. Create a new vendor document in Firestore with the validated data.
  console.log('New vendor signup:', validatedFields.data);

  await new Promise(res => setTimeout(res, 1000));

  return { message: 'Vendor signup successful!', success: true, role: 'vendor' };
}


const orderSchema = z.object({
    vendorId: z.string(),
    quantity: z.coerce.number().min(1)
});

export async function placeOrderAction(vendorId: string, quantity: number) {
    const validatedFields = orderSchema.safeParse({ vendorId, quantity });

    if (!validatedFields.success) {
        throw new Error('Invalid order data.');
    }
    
    // Simulate creating an order in the database
    console.log('Placing order for:', validatedFields.data);
    await new Promise(res => setTimeout(res, 1500));

    // Redirect to orders page after placing order
    redirect('/orders');
}

export async function updateOrderStatusAction(orderId: string, status: 'Delivered' | 'Cancelled') {
  console.log(`Updating order ${orderId} to ${status}`);
  // Simulate database update
  await new Promise(res => setTimeout(res, 500));
  redirect('/vendor/dashboard');
}
