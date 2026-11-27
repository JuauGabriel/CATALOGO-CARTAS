import prisma from "../lib/prisma.js";
import {globalService} from "../services/globalService.js";

const cardService = globalService(prisma.card);

export const getCards = async (req, res) => {
  const card = await cardService.getAll();

  return res.status(200).json(card);
};

export const createCard = async (req, res) => {
  const card = await cardService.create(req.body);

  return res.status(201).json(card);
};

export const getCardById = async (req, res) => {
  const card = await cardService.getById(req.params.id);

  return res.status(200).json(card);
};

export const updateCard = async (req, res) => {
  const card = await cardService.update(req.params.id, req.body);

  return res.status(200).json(card);
}

export const deleteCard = async (req, res) => {
  const card = await cardService.Delete()

  return res.status(200).json(card);
}