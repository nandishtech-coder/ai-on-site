import { z } from "zod";

export const LEAD_PROMPT_AFTER_VISITOR_MESSAGES = 2;

export function shouldPromptForLead(visitorMessageCount: number) {
  return Number.isInteger(visitorMessageCount) && visitorMessageCount >= LEAD_PROMPT_AFTER_VISITOR_MESSAGES;
}

export const LeadContactSchema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(1).max(50),
  address: z.string().trim().min(1).max(500),
});