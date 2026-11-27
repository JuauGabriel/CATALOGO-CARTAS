import prisma from "../lib/prisma.js";
import { globalService } from "../services/globalService.js";

const collectionItemService = globalService(prisma.collectionItem);

export const getCollectionItems = async (req, res) => {
    const items = await prisma.collectionItem.findMany({
        where: { collectionId: Number(req.params.collectionId)},
        include: { card: true }
    }); 
    return res.status(200).json(items);
};

export const addCollectionItem = async (req, res) => {
    const { cardId, collectionId, quantity = 1, purchasePrice} = req.body;

    const item = await prisma.collectionItem.upsert({
        where: {
            cardId_collectionId: {
                cardId: Number(cardId),
                collectionId: Number(collectionId)
            }
        },

        update: {
            quantity: {
                increment: Number(quantity)
            }
        },

        create: {
            cardId: Number(cardId),
            collectionId: Number(collectionId),
            quantity: Number(quantity),
            purchasePrice
        }
    });

    return res.status(201).json(item);
};

export const updateCollectionItem = async (req, res) => {
    const item = await collectionItemService.update(
        req.params.id,
        req.body
    );

    return res.status(200).json(item);
}

export const deleteCollectionItem = async (req, res) => {
  await collectionItemService.Delete(req.params.id);

  return res.status(200).json({
    message: "Carta removida da coleção com sucesso."
  });
};