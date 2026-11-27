import { z } from "zod";

export const collectionItemSchema = z.object({
  cardId: z.coerce.number().int().positive(),
  collectionId: z.coerce.number().int().positive(),
  quantity: z.coerce.number().int().positive().default(1),
  purchasePrice: z.coerce.number().nonnegative().optional(),
});

export const cardSchema = z.object({
  name: z.string().trim().min(1),
  apiId: z.string().trim().min(1),
  number: z.string().trim().min(1),
  imageUrl: z.string().url(),
  rarityId: z.coerce.number().int().positive(),
  expansionId: z.coerce.number().int().positive(),
});

export const raritySchema = z.object({
  name: z.string().trim().min(1),
});

export const expansionSchema = z.object({
  name: z.string().trim().min(1),
  code: z.string().trim().min(1),
  apiId: z.string().trim().min(1),
});

export const collectionSchema = z.object({
  name: z.string().trim().min(1),
});

export const priceSchema = z.object({
  cardId: z.coerce.number().int().positive(),
  marketPrice: z.coerce.number().nonnegative(),
});

const nonEmptyObject = (schema) =>
  schema.refine((data) => Object.keys(data).length > 0, {
    message: "Informe pelo menos um campo para atualizar.",
  });

export const updateCardSchema = nonEmptyObject(cardSchema.partial());
export const updateRaritySchema = nonEmptyObject(raritySchema.partial());
export const updateExpansionSchema = nonEmptyObject(expansionSchema.partial());
export const updateCollectionSchema = nonEmptyObject(
  collectionSchema.partial(),
);

export const updateCollectionItemSchema = z.object({
  cardId: z.coerce.number().int().positive().optional(),
  collectionId: z.coerce.number().int().positive().optional(),
  quantity: z.coerce.number().int().positive().optional(),
  purchasePrice: z.coerce.number().nonnegative().optional()
}).refine(
  (data) => Object.keys(data).length > 0,
  "Informe pelo menos um campo para atualizar."
);

export const updatePriceSchema = nonEmptyObject(priceSchema.partial());
