import prisma from "../lib/prisma.js";
import {globalService} from "../services/globalService.js";

const collectionService = globalService(prisma.collection);

export const getCollection = async (req, res) => {
  const card = await collectionService.getAll();

  return res.status(200).json(card);
};

export const createCollection = async (req, res) => {
  const card = await collectionService.create(req.body);

  return res.status(201).json(card);
};

export const getCollectionById = async (req, res) => {
  const card = await collectionService.getById(req.params.id);

  return res.status(200).json(card);
};

export const updateCollection = async (req, res) => {
  const card = await collectionService.update(req.params.id, req.body);

  return res.status(200).json(card);
}

export const deleteCollection = async (req, res) => {
  const card = await collectionService.Delete()

  return res.status(200).json(card);
}