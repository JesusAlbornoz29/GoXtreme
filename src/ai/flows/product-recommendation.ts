// This is a server action.
'use server';
/**
 * @fileOverview Product recommendation AI agent.
 *
 * - getProductRecommendations - A function that returns a list of recommended products.
 * - ProductRecommendationInput - The input type for the getProductRecommendations function.
 * - ProductRecommendationOutput - The return type for the getProductRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductRecommendationInputSchema = z.object({
  viewingHistory: z.array(
    z.object({
      productId: z.string().describe('The ID of the viewed product.'),
    })
  ).optional().describe('The user viewing history.'),
  cartItems: z.array(
    z.object({
      productId: z.string().describe('The ID of the product in the cart.'),
      quantity: z.number().describe('The quantity of the product in the cart.'),
    })
  ).optional().describe('The items currently in the user cart.'),
});
export type ProductRecommendationInput = z.infer<typeof ProductRecommendationInputSchema>;

const ProductRecommendationOutputSchema = z.array(
  z.object({
    productId: z.string().describe('The ID of the recommended product.'),
    reason: z.string().describe('The reason for recommending this product.'),
  })
);
export type ProductRecommendationOutput = z.infer<typeof ProductRecommendationOutputSchema>;

export async function getProductRecommendations(input: ProductRecommendationInput): Promise<ProductRecommendationOutput> {
  return productRecommendationFlow(input);
}

const productRecommendationPrompt = ai.definePrompt({
  name: 'productRecommendationPrompt',
  input: {schema: ProductRecommendationInputSchema},
  output: {schema: ProductRecommendationOutputSchema},
  prompt: `You are a product recommendation expert for an online skate shop.

  Based on the user's viewing history and items in their cart, recommend other products that they might be interested in.

  Viewing History:
  {{#if viewingHistory}}
    {{#each viewingHistory}}
      - Product ID: {{this.productId}}
    {{/each}}
  {{else}}
    No viewing history.
  {{/if}}

  Cart Items:
  {{#if cartItems}}
    {{#each cartItems}}
      - Product ID: {{this.productId}}, Quantity: {{this.quantity}}
    {{/each}}
  {{else}}
    No items in cart.
  {{/if}}

  Recommend products based on viewing history and cart items and provide a reason for each recommendation.
  Ensure that the output is a valid JSON array of product recommendations.
  `,
});

const productRecommendationFlow = ai.defineFlow(
  {
    name: 'productRecommendationFlow',
    inputSchema: ProductRecommendationInputSchema,
    outputSchema: ProductRecommendationOutputSchema,
  },
  async input => {
    const {output} = await productRecommendationPrompt(input);
    return output!;
  }
);
