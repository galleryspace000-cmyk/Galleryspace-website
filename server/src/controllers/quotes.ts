import { Request, Response } from 'express';
import prisma from '../prisma';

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
    const quote = await prisma.quote.create({
      data: { artist, line }
    });
    res.status(201).json(quote);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create quote' });
  }
};

export const updateQuote = async (req: Request, res: Response) => {
  try {
    const { artist, line } = req.body;
    const quote = await prisma.quote.update({
      where: { id: String(req.params.id) },
      data: { artist, line }
    });
    res.json(quote);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update quote' });
  }
};

export const deleteQuote = async (req: Request, res: Response) => {
  try {
    await prisma.quote.delete({ where: { id: String(req.params.id) } });
    res.json({ message: 'Quote deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete quote' });
  }
};
