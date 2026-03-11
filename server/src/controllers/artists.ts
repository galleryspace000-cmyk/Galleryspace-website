import { Request, Response } from 'express';
import prisma from '../prisma';
import { deleteCloudinaryImage } from '../services/cloudinaryUtils';

export const getArtists = async (req: Request, res: Response) => {
  try {
    const artists = await prisma.artist.findMany();
    res.json(artists);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch artists' });
  }
};

export const getArtistById = async (req: Request, res: Response) => {
  try {
    const artist = await prisma.artist.findUnique({
      where: { id: String(req.params.id) },
      include: { artworks: true }
    });
    if (!artist) return res.status(404).json({ error: 'Artist not found' });
    res.json(artist);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch artist' });
  }
};

export const createArtist = async (req: Request, res: Response) => {
  try {
    const { name, bio, contactEmail, phone } = req.body;
    let imageUrl = null;
    if (req.file) {
      imageUrl = req.file.path;
    }
    const artist = await prisma.artist.create({
      data: { name, bio, contactEmail, phone, imageUrl }
    });
    res.status(201).json(artist);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create artist' });
  }
};

export const updateArtist = async (req: Request, res: Response) => {
  try {
    const { name, bio, contactEmail, phone } = req.body;
    const dataToUpdate: any = { name, bio, contactEmail, phone };
    if (req.file) {
      dataToUpdate.imageUrl = req.file.path;
    }
    const artist = await prisma.artist.update({
      where: { id: String(req.params.id) },
      data: dataToUpdate
    });
    res.json(artist);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update artist' });
  }
};

export const deleteArtist = async (req: Request, res: Response) => {
  try {
    const artist = await prisma.artist.findUnique({ where: { id: String(req.params.id) } });
    if (artist && artist.imageUrl) {
      await deleteCloudinaryImage(artist.imageUrl);
    }
    await prisma.artist.delete({ where: { id: String(req.params.id) } });
    res.json({ message: 'Artist deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete artist' });
  }
};
