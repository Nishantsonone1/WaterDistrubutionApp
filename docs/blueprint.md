# **App Name**: Jal Jeevan

## Core Features:

- User Authentication: Secure user signup and login using phone number/email with Firebase Authentication.
- Vendor Listings: Display a list of nearby water vendors based on the user's address, with vendor details fetched from Firestore.
- Distance Calculation: Calculate the distance between the user and vendors using their lat-long coordinates.
- Order Placement: Allow users to place orders with selected vendors, specifying quantity, and store the order details in Firestore.
- Monthly Subscriptions: Enable users to subscribe for regular water can deliveries (weekly, bi-weekly, or monthly), manage delivery schedules, and save subscription details in Firestore.
- User Profile Management: Allow users to manage their profile information, delivery address, view past orders, and active subscriptions.
- Realtime Recommendations: Use the location, order history, vendor details, and user reviews in the Firestore database as a tool, the LLM reasons over it and suggest vendors

## Style Guidelines:

- Primary color: Light blue (#ADD8E6), reflecting water and cleanliness.
- Background color: Very light blue (#F0F8FF), for a clean and refreshing feel.
- Accent color: Darker blue (#4682B4), to provide contrast and highlight key actions.
- Body and headline font: 'PT Sans' for a modern and readable style.
- Use clear, simple icons related to water, delivery, and user profile.
- Implement a clean and intuitive layout with a bottom navigation bar for easy access to Home, Subscriptions, Orders, and Profile.
- Subtle animations and transitions to provide a smooth and engaging user experience.