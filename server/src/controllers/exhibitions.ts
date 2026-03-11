import { Request, Response } from 'express';
import prisma from '../prisma';
import { deleteCloudinaryImage } from '../services/cloudinaryUtils';

export const getExhibitions = async (req: Request, res: Response) => {
  try {
    const exhibitions = await prisma.exhibition.findMany({
      include: { artworks: { include: { artwork: true } } }
    });
    // Dynamically calculate status based on current date
    const now = new Date();
    const formatted = exhibitions.map(ex => {
      let status = 'upcoming';
      if (now > ex.endDate) {
        status = 'past';
      } else if (now >= ex.startDate && now <= ex.endDate) {
        status = 'ongoing';
      }
      return { ...ex, status };
    });
    res.json(formatted);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch exhibitions' });
  }
};

export const getExhibitionById = async (req: Request, res: Response) => {
  try {
    const exhibition = await prisma.exhibition.findUnique({
      where: { id: String(req.params.id) },
      include: { artworks: { include: { artwork: true } } }
    });
    if (!exhibition) return res.status(404).json({ error: 'Exhibition not found' });
    
    let status = 'upcoming';
    const now = new Date();
    if (now > exhibition.endDate) {
      status = 'past';
    } else if (now >= exhibition.startDate && now <= exhibition.endDate) {
      status = 'ongoing';
    }
    
    res.json({ ...exhibition, status });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch exhibition' });
  }
};

export const createExhibition = async (req: Request, res: Response) => {
  try {
    const { title, startDate, endDate, description, userPerspective, location, curatorNotes, artworkIds } = req.body;
    let coverImage = null;
    let detailImage = null;
    if (req.files) {
      const files = req.files as { [fieldname: string]: Express.Multer.File[] };
      if (files['coverImage'] && files['coverImage'].length > 0) {
        coverImage = files['coverImage'][0].path;
      }
      if (files['detailImage'] && files['detailImage'].length > 0) {
        detailImage = files['detailImage'][0].path;
      }
    }
    
    let artworkData: any[] = [];
    if (artworkIds) {
      const ids = Array.isArray(artworkIds) ? artworkIds : JSON.parse(artworkIds);
      artworkData = ids.map((id: string) => ({ artworkId: id }));
    }

    const exhibition = await prisma.exhibition.create({
      data: {
        title,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        description,
        userPerspective: curatorNotes || userPerspective,
        location,
        coverImage,
        detailImage,
        ...(artworkData.length > 0 ? { artworks: { create: artworkData } } : {})
      }
    });
    res.status(201).json(exhibition);
  } catch (error) {
    console.error('Error creating exhibition:', error);
    res.status(500).json({ error: 'Failed to create exhibition' });
  }
};

export const updateExhibition = async (req: Request, res: Response) => {
  try {
    const { title, startDate, endDate, description, userPerspective, location, artworkIds } = req.body;
    
    const dataToUpdate: any = {
      title,
      description,
      userPerspective,
      location,
    };
    
    if (startDate) dataToUpdate.startDate = new Date(startDate);
    if (endDate) dataToUpdate.endDate = new Date(endDate);
    if (req.files) {
      const files = req.files as { [fieldname: string]: Express.Multer.File[] };
      if (files['coverImage'] && files['coverImage'].length > 0) {
        dataToUpdate.coverImage = files['coverImage'][0].path;
      }
      if (files['detailImage'] && files['detailImage'].length > 0) {
        dataToUpdate.detailImage = files['detailImage'][0].path;
      }
    }

    const exhibition = await prisma.exhibition.update({
      where: { id: String(req.params.id) },
      data: dataToUpdate
    });
    
    // Update artworks if provided
    if (artworkIds) {
      const ids = Array.isArray(artworkIds) ? artworkIds : JSON.parse(artworkIds);
      
      // Delete existing
      await prisma.exhibitionArtwork.deleteMany({
        where: { exhibitionId: String(req.params.id) }
      });
      
      // Insert new
      if (ids.length > 0) {
        const newArtworks = ids.map((id: string) => ({ exhibitionId: String(req.params.id), artworkId: id }));
        await prisma.exhibitionArtwork.createMany({ data: newArtworks });
      }
    }

    res.json(exhibition);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update exhibition' });
  }
};

export const deleteExhibition = async (req: Request, res: Response) => {
  try {
    const exhibition = await prisma.exhibition.findUnique({ where: { id: String(req.params.id) } });
    if (exhibition) {
      if (exhibition.coverImage) await deleteCloudinaryImage(exhibition.coverImage);
      if (exhibition.detailImage) await deleteCloudinaryImage(exhibition.detailImage);
    }
    await prisma.exhibition.delete({ where: { id: String(req.params.id) } });
    res.json({ message: 'Exhibition deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete exhibition' });
  }
};
