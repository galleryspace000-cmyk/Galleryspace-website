import { Request, Response } from 'express';
import prisma from '../prisma';
import { deleteCloudinaryImage } from '../services/cloudinaryUtils';

export const getQuotes = async (req: Request, res: Response) => {
  try {
    const quotes = await prisma.quote.findMany();
    res.json(quotes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch quotes' });
  }
};

export const createQuote = async (req: Request, res: Response) => {
  try {
    const { artist, line } = req.body;
    let imageUrl = null;
    if (req.file) {
      imageUrl = req.file.path;
    }
    const quote = await prisma.quote.create({
      data: { artist, line, imageUrl }
    });
    res.status(201).json(quote);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create quote' });
  }
};

export const updateQuote = async (req: Request, res: Response) => {
  try {
    const { artist, line } = req.body;
    const dataToUpdate: any = { artist, line };
    if (req.file) {
      dataToUpdate.imageUrl = req.file.path;
    }
    const quote = await prisma.quote.update({
      where: { id: String(req.params.id) },
      data: dataToUpdate
    });
    res.json(quote);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update quote' });
  }
};

export const deleteQuote = async (req: Request, res: Response) => {
  try {
    const quote = await prisma.quote.findUnique({ where: { id: String(req.params.id) } });
    if (quote && quote.imageUrl) {
      await deleteCloudinaryImage(quote.imageUrl);
    }
    await prisma.quote.delete({ where: { id: String(req.params.id) } });
    res.json({ message: 'Quote deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete quote' });
  }
};
