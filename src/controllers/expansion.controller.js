import prisma from "../lib/prisma.js";
import {globalService} from "../services/globalService.js";

const expansionService = globalService(prisma.expansion);

export const getExpansions = async (req, res) => {
  const expansions = await expansionService.getAll();

  return res.status(200).json(expansions);
};

export const createExpansion = async (req, res) => {
  const expansion = await expansionService.create(req.body);

  return res.status(201).json(expansion);
};

export const getExpansionById = async (req, res) => {
  const expansion = await expansionService.getById(req.params.id);

  return res.status(200).json(expansion);
};

export const updateExpansion = async (req, res) => {
  const expansion = await expansionService.update(req.params.id, req.body);

  return res.status(200).json(expansion);
}

export const deleteExpansion = async (req, res) => {
  const expansion = await expansionService.Delete()

  return res.status(200).json(expansion);
}