'use server';
/**
 * @fileOverview Business strategy AI agent.
 *
 * - getBusinessStrategy - A function that returns strategic business recommendations.
 * - BusinessStrategyInput - The input type for the getBusinessStrategy function.
 * - BusinessStrategyOutput - The return type for the getBusinessStrategy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductInfoSchema = z.object({
  id: z.string().describe('The unique ID of the product.'),
  name: z.string().describe('The name of the product.'),
  price: z.number().describe('The current price of the product.'),
  category: z.string().describe('The category of the product.'),
});

const SalesDataSchema = z.object({
  productId: z.string().describe('The ID of the product.'),
  unitsSold: z.number().describe('The number of units sold.'),
});

const BusinessStrategyInputSchema = z.object({
  products: z.array(ProductInfoSchema).describe('The list of all products in the store.'),
  topSellingProducts: z.array(SalesDataSchema).describe('A list of the top-selling products.'),
  slowMovingProducts: z.array(SalesDataSchema).describe('A list of products that are not selling well.'),
});
export type BusinessStrategyInput = z.infer<typeof BusinessStrategyInputSchema>;

const InventorySuggestionSchema = z.object({
  productId: z.string().describe('The ID of the product to restock.'),
  productName: z.string().describe('The name of the product.'),
  suggestion: z.string().describe('The specific recommendation for restocking (e.g., "Restock 50 units", "High risk of stockout").'),
  reason: z.string().describe('The reason for the suggestion (e.g., "High demand, consistent top seller.").'),
});

const PricingStrategySchema = z.object({
  productId: z.string().describe('The ID of the product.'),
  productName: z.string().describe('The name of the product.'),
  currentPrice: z.number().describe('The current price of the product.'),
  suggestedPrice: z.number().describe('The new suggested price for the product.'),
  reason: z.string().describe('The reason for the price change suggestion (e.g., "Item is slow-moving, a price reduction could increase sales volume.").'),
});

const PromotionStrategySchema = z.object({
    productId: z.string().describe('The ID of the product to promote.'),
    productName: z.string().describe('The name of the product.'),
    suggestion: z.string().describe('The specific promotional idea (e.g., "Create a bundle with a best-seller", "Offer a 20% discount for a limited time").'),
    reason: z.string().describe('The reason for the promotional strategy (e.g., "This item has very low sales, a promotion is needed to clear stock.").'),
});


const BusinessStrategyOutputSchema = z.object({
    inventorySuggestions: z.array(InventorySuggestionSchema).describe('Recommendations for which products to restock.'),
    pricingSuggestions: z.array(PricingStrategySchema).describe('Suggestions for adjusting prices on certain products to improve sales.'),
    promotionSuggestions: z.array(PromotionStrategySchema).describe('Ideas for promotions or special offers to move slow-selling items.'),
});
export type BusinessStrategyOutput = z.infer<typeof BusinessStrategyOutputSchema>;


export async function getBusinessStrategy(input: BusinessStrategyInput): Promise<BusinessStrategyOutput> {
  return strategyFlow(input);
}

const strategyPrompt = ai.definePrompt({
  name: 'strategyPrompt',
  input: {schema: BusinessStrategyInputSchema},
  output: {schema: BusinessStrategyOutputSchema},
  prompt: `You are an expert e-commerce business analyst for an online skate shop.
Your task is to provide actionable strategies based on sales data.

Analyze the provided data: the full product catalog, the top-selling products, and the slow-moving products.

Based on your analysis, provide concrete recommendations for:
1.  **Inventory:** For the top-selling products, generate an alert to re-stock them. The suggestion should be a clear warning like "Cuidado, estás a punto de quedarte sin stock de este artículo" or "Reponer urgentemente".
2.  **Pricing:** For some of the slow-moving items, suggest a new, lower price to increase sales velocity. The reason should explain that lowering the price can help move the item. Provide a specific new price.
3.  **Promotions:** For other slow-moving items, suggest a promotional strategy, like a "2x1" deal, a bundle with a popular product, or a special discount. The reason should explain why this will help sell the item.

Your response must be a valid JSON object matching the defined output schema.

## Full Product Catalog
{{#each products}}
- ID: {{this.id}}, Name: {{this.name}}, Price: {{this.price}}, Category: {{this.category}}
{{/each}}

## Top-Selling Products (by units sold)
{{#each topSellingProducts}}
- Product ID: {{this.productId}}, Units Sold: {{this.unitsSold}}
{{/each}}

## Slow-Moving Products (by units sold)
{{#each slowMovingProducts}}
- Product ID: {{this.productId}}, Units Sold: {{this.unitsSold}}
{{/each}}
  `,
});

const strategyFlow = ai.defineFlow(
  {
    name: 'strategyFlow',
    inputSchema: BusinessStrategyInputSchema,
    outputSchema: BusinessStrategyOutputSchema,
  },
  async input => {
    const {output} = await strategyPrompt(input);
    return output!;
  }
);
