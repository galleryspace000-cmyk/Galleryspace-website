import { Request, Response } from 'express';
import prisma from '../prisma';
import { deleteCloudinaryImage } from '../services/cloudinaryUtils';

export const getArtworks = async (req: Request, res: Response) => {
  try {
    const { isGalleryCollection, isForSale } = req.query;
    let filter: any = {};
    if (isGalleryCollection !== undefined) {
      filter.isGalleryCollection = isGalleryCollection === 'true';
    }
    if (isForSale !== undefined) {
      filter.isForSale = isForSale === 'true';
    }

    const artworks = await prisma.artwork.findMany({
      where: filter,
      include: { artist: true }
    });
    res.json(artworks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch artworks' });
  }
};

export const getArtworkById = async (req: Request, res: Response) => {
  try {
    const artwork = await prisma.artwork.findUnique({
      where: { id: String(req.params.id) },
      include: { artist: true, exhibitions: { include: { exhibition: true } } }
    });
    if (!artwork) return res.status(404).json({ error: 'Artwork not found' });
    res.json(artwork);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch artwork' });
  }
};

export const createArtwork = async (req: Request, res: Response) => {
  try {
    const { title, artistId, medium, dimensions, year, price, description, isGalleryCollection, isForSale } = req.body;
    let imageUrl = null;
    if (req.file) {
      imageUrl = req.file.path;
    }
    const artwork = await prisma.artwork.create({
      data: {
        title,
        artistId,
        medium,
        dimensions,
        year,
        price: price || null,
        description,
        isGalleryCollection: isGalleryCollection === 'true' || isGalleryCollection === true,
        isForSale: isForSale === 'true' || isForSale === true,
        imageUrl
      }
    });
    res.status(201).json(artwork);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create artwork' });
  }
};

export const updateArtwork = async (req: Request, res: Response) => {
  try {
    const { title, artistId, medium, dimensions, year, price, description, isGalleryCollection, isForSale } = req.body;
    const dataToUpdate: any = {
      title,
      artistId,
      medium,
      dimensions,
      year,
      price: price || null,
      description,
      isGalleryCollection: isGalleryCollection === 'true' || isGalleryCollection === true,
      isForSale: isForSale === 'true' || isForSale === true,
    };
    if (req.file) {
      dataToUpdate.imageUrl = req.file.path;
    }
    const artwork = await prisma.artwork.update({
      where: { id: String(req.params.id) },
      data: dataToUpdate
    });
    res.json(artwork);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update artwork' });
  }
};

export const deleteArtwork = async (req: Request, res: Response) => {
  try {
    const artwork = await prisma.artwork.findUnique({ where: { id: String(req.params.id) } });
    if (artwork && artwork.imageUrl) {
      await deleteCloudinaryImage(artwork.imageUrl);
    }
    await prisma.artwork.delete({ where: { id: String(req.params.id) } });
    res.json({ message: 'Artwork deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete artwork' });
  }
};
