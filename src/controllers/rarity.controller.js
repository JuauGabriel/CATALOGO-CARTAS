import prisma from "../lib/prisma.js";
import {globalService} from "../services/globalService.js";

const rarityService = globalService(prisma.rarity);

export const getRarity = async (req, res) => {
  const card = await rarityService.getAll();

  return res.status(200).json(card);
};

export const createRarity = async (req, res) => {
  const card = await rarityService.create(req.body);

  return res.status(201).json(card);
};

export const getRarityById = async (req, res) => {
  const card = await rarityService.getById(req.params.id);

  return res.status(200).json(card);
};

export const updateRarity = async (req, res) => {
  const card = await rarityService.update(req.params.id, req.body);

  return res.status(200).json(card);
}

export const deleteRarity = async (req, res) => {
  const card = await rarityService.Delete()

  return res.status(200).json(card);
}