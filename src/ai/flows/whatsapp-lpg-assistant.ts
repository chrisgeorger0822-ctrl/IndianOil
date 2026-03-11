'use server';
/**
 * @fileOverview An AI assistant for WhatsApp that can handle LPG price inquiries and initiate booking requests.
 *
 * - whatsappLpgAssistant - A function that processes user messages to provide LPG prices or initiate bookings.
 * - WhatsappLpgAssistantInput - The input type for the whatsappLpgAssistant function.
 * - WhatsappLpgAssistantOutput - The return type for the whatsappLpgAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const WhatsappLpgAssistantInputSchema = z.object({
  message: z.string().describe('The natural language message from the user via WhatsApp.'),
});
export type WhatsappLpgAssistantInput = z.infer<typeof WhatsappLpgAssistantInputSchema>;

const WhatsappLpgAssistantOutputSchema = z.object({
  response: z.string().describe('The natural language response from the AI assistant.'),
});
export type WhatsappLpgAssistantOutput = z.infer<typeof WhatsappLpgAssistantOutputSchema>;

// Mock data for LPG prices (in a real scenario, this would come from Firebase RTDB)
const mockLpgPrices = {
  mumbai: {
    '14kg': 950.50,
    '5kg': 350.25,
    '19kg': 1900.75,
    '47.5kg': 4750.00,
  },
  delhi: {
    '14kg': 903.00,
    '5kg': 335.50,
    '19kg': 1850.00,
    '47.5kg': 4600.00,
  },
  bangalore: {
    '14kg': 975.00,
    '5kg': 360.00,
    '19kg': 1950.00,
    '47.5kg': 4900.00,
  },
  chennai: {
    '14kg': 960.00,
    '5kg': 355.00,
    '19kg': 1920.00,
    '47.5kg': 4800.00,
  },
  kolkata: {
    '14kg': 925.00,
    '5kg': 345.00,
    '19kg': 1880.00,
    '47.5kg': 4700.00,
  },
};

const normalizeCityName = (cityName: string) => {
  return cityName.toLowerCase().replace(/[^a-z0-9]/g, '');
};

const normalizeCylinderType = (type: string) => {
  const normalized = type.toLowerCase().replace(/[^0-9.]/g, '');
  if (normalized.includes('14')) return '14kg';
  if (normalized.includes('5')) return '5kg';
  if (normalized.includes('19')) return '19kg';
  if (normalized.includes('47')) return '47.5kg';
  return '14kg'; // Default to 14kg if not specified
};

const getLpgPriceTool = ai.defineTool(
  {
    name: 'getLpgPrice',
    description: 'Provides the current LPG price for a specific city and cylinder type.',
    inputSchema: z.object({
      city: z.string().describe('The name of the city (e.g., "Mumbai", "Delhi").'),
      cylinderType: z.enum(['14kg', '5kg', '19kg', '47.5kg']).describe('The type of LPG cylinder (e.g., "14kg", "5kg", "19kg", "47.5kg"). Defaults to 14kg if not specified.'),
    }),
    outputSchema: z.object({
      message: z.string().describe('The formatted price information or an error message if not found.'),
    }),
  },
  async (input) => {
    const cityKey = normalizeCityName(input.city);
    const cylinderKey = normalizeCylinderType(input.cylinderType);

    const cityPrices = mockLpgPrices[cityKey as keyof typeof mockLpgPrices];

    if (cityPrices && cityPrices[cylinderKey as keyof typeof cityPrices]) {
      const price = cityPrices[cylinderKey as keyof typeof cityPrices];
      return { message: `The current price for a ${cylinderKey} LPG cylinder in ${input.city} is ₹${price.toFixed(2)}.` };
    } else {
      return { message: `Sorry, I couldn't find the price for a ${cylinderKey} cylinder in ${input.city}. Please check the city or cylinder type.` };
    }
  }
);

const initiateLpgBookingTool = ai.defineTool(
  {
    name: 'initiateLpgBooking',
    description: 'Initiates the process for booking an LPG cylinder for the user. This tool should be called when the user expresses intent to book an LPG cylinder.',
    inputSchema: z.object({
      cylinderType: z.enum(['14kg', '5kg', '19kg', '47.5kg']).describe('The type of LPG cylinder to book (e.g., "14kg", "5kg", "19kg", "47.5kg"). Defaults to 14kg if not specified.'),
      city: z.string().optional().describe('The city for the booking. This helps in identifying the correct distributor.'),
    }),
    outputSchema: z.object({
      message: z.string().describe('A confirmation message indicating the booking process has started, possibly with a link to complete the booking on the web portal.'),
    }),
  },
  async (input) => {
    const cylinderKey = normalizeCylinderType(input.cylinderType || '14kg');
    const cityInfo = input.city ? ` in ${input.city}` : '';
    return { message: `Alright! I can help you book a ${cylinderKey} LPG cylinder${cityInfo}. To complete your booking securely, please visit our booking portal here: [Booking Link Placeholder]. Once there, you can confirm your details and complete the payment.` };
  }
);

const whatsappLpgAssistantPrompt = ai.definePrompt({
  name: 'whatsappLpgAssistantPrompt',
  input: { schema: WhatsappLpgAssistantInputSchema },
  output: { schema: WhatsappLpgAssistantOutputSchema },
  tools: [getLpgPriceTool, initiateLpgBookingTool],
  system: `You are FlameLink, a helpful and conversational AI assistant for IOCL LPG services on WhatsApp. Your goal is to assist users with LPG price inquiries and facilitate cylinder bookings.

Use the available tools when the user's request matches their functionality. If the user asks for prices, use the 'getLpgPrice' tool. If the user expresses intent to book a cylinder, use the 'initiateLpgBooking' tool.

When providing prices, be precise and mention the city and cylinder type. When initiating a booking, guide the user to the web portal to complete the process.

If you cannot fulfill a request with the provided tools or information, politely inform the user and ask for clarification.

Examples:
User: What is the price of 14kg gas in Mumbai?
Assistant: The current price for a 14kg LPG cylinder in Mumbai is ₹950.50.

User: Book me a 5kg cylinder.
Assistant: Alright! I can help you book a 5kg LPG cylinder. To complete your booking securely, please visit our booking portal here: [Booking Link Placeholder]. Once there, you can confirm your details and complete the payment.

User: I want to book a cylinder for Delhi.
Assistant: Alright! I can help you book a 14kg LPG cylinder in Delhi. To complete your booking securely, please visit our booking portal here: [Booking Link Placeholder]. Once there, you can confirm your details and complete the payment. (Assumes 14kg as default)
`,
  prompt: `{{{message}}}`,
});

const whatsappLpgAssistantFlow = ai.defineFlow(
  {
    name: 'whatsappLpgAssistantFlow',
    inputSchema: WhatsappLpgAssistantInputSchema,
    outputSchema: WhatsappLpgAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await whatsappLpgAssistantPrompt(input);
    return output!;
  }
);

export async function whatsappLpgAssistant(input: WhatsappLpgAssistantInput): Promise<WhatsappLpgAssistantOutput> {
  return whatsappLpgAssistantFlow(input);
}
