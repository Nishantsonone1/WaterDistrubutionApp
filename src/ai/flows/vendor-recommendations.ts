'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing personalized vendor recommendations to users.
 *
 * The flow takes into account user location, past order history, vendor ratings, and reviews to suggest the most suitable water vendors.
 *
 * @interface VendorRecommendationsInput - The input type for the vendor recommendations flow.
 * @interface VendorRecommendationsOutput - The output type for the vendor recommendations flow.
 * @function getVendorRecommendations - The main function to trigger the vendor recommendation flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VendorRecommendationsInputSchema = z.object({
  userLocation: z.object({
    latitude: z.number().describe('The latitude of the user.'),
    longitude: z.number().describe('The longitude of the user.'),
  }).describe('The current location of the user.'),
  pastOrderHistory: z.array(z.string()).describe('An array of past order IDs for the user.'),
  vendorDetails: z.array(z.object({
    name: z.string().describe('The name of the vendor.'),
    price_per_can: z.number().describe('The price per water can.'),
    address: z.string().describe('The address of the vendor.'),
    latitude: z.number().describe('The latitude of the vendor.'),
    longitude: z.number().describe('The longitude of the vendor.'),
    contact: z.string().describe('The contact information of the vendor.'),
    rating: z.number().optional().describe('The rating of the vendor (optional).'),
    reviews: z.array(z.string()).optional().describe('An array of user reviews for the vendor (optional).'),
  })).describe('An array of vendor details.'),
  userReviews: z.array(z.object({
    vendorName: z.string().describe('The name of the vendor being reviewed.'),
    reviewText: z.string().describe('The text of the user review.'),
  })).optional().describe('An array of user reviews (optional).'),
});
export type VendorRecommendationsInput = z.infer<typeof VendorRecommendationsInputSchema>;

const VendorRecommendationsOutputSchema = z.array(z.object({
  vendorName: z.string().describe('The name of the recommended vendor.'),
  reason: z.string().describe('The reason for recommending this vendor.'),
}));
export type VendorRecommendationsOutput = z.infer<typeof VendorRecommendationsOutputSchema>;

export async function getVendorRecommendations(input: VendorRecommendationsInput): Promise<VendorRecommendationsOutput> {
  return vendorRecommendationsFlow(input);
}

const vendorRecommendationPrompt = ai.definePrompt({
  name: 'vendorRecommendationPrompt',
  input: {schema: VendorRecommendationsInputSchema},
  output: {schema: VendorRecommendationsOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized water vendor recommendations to users.

  Consider the user's location, past order history, vendor details, ratings, and reviews to suggest the most suitable vendors.

  User Location: Latitude: {{userLocation.latitude}}, Longitude: {{userLocation.longitude}}
  Past Order History: {{#if pastOrderHistory.length}}{{#each pastOrderHistory}}- {{this}}
  {{/each}}{{else}}No past orders{{/if}}
  Vendor Details: {{#each vendorDetails}}- Name: {{this.name}}, Price: {{this.price_per_can}}, Address: {{this.address}}, Rating: {{this.rating}}, Reviews: {{#if this.reviews.length}}{{#each this.reviews}}- {{this}}
  {{/each}}{{else}}No reviews{{/if}}
  {{/each}}
  User Reviews: {{#if userReviews.length}}{{#each userReviews}}- Vendor: {{this.vendorName}}, Review: {{this.reviewText}}
  {{/each}}{{else}}No user reviews provided.{{/if}}

  Recommend vendors that are close to the user, have good ratings, and align with their past order history. Provide a brief reason for each recommendation.

  Format your response as a JSON array of vendor names and reasons:
  [
    {
      "vendorName": "Vendor Name",
      "reason": "Reason for recommendation"
    }
  ]
  `,
});

const vendorRecommendationsFlow = ai.defineFlow(
  {
    name: 'vendorRecommendationsFlow',
    inputSchema: VendorRecommendationsInputSchema,
    outputSchema: VendorRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await vendorRecommendationPrompt(input);
    return output!;
  }
);

