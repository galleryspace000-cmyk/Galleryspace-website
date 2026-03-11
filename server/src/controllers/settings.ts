import { Request, Response } from 'express';
import prisma from '../prisma';
import { deleteCloudinaryImage } from '../services/cloudinaryUtils';

export const getSettings = async (req: Request, res: Response) => {
  try {
    const settings = await prisma.siteSetting.findMany();
    // Convert to a simple Key-Value object
    const formatted = settings.reduce((acc: any, curr) => {
      acc[curr.key] = curr.value;
      return acc;
    }, {});
    
    // Default hero image if none
    if (!formatted['hero_image']) {
      formatted['hero_image'] = '/gal.png';
    }
    
    res.json(formatted);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
};

export const updateSettings = async (req: Request, res: Response) => {
  try {
    const { hero_description } = req.body;
    
    if (hero_description !== undefined) {
      await prisma.siteSetting.upsert({
        where: { key: 'hero_description' },
        update: { value: hero_description },
        create: { key: 'hero_description', value: hero_description }
      });
    }

    if (req.file) {
      const heroImage = req.file.path;
      
      const existingSetting = await prisma.siteSetting.findUnique({ where: { key: 'hero_image' }});
      if (existingSetting && existingSetting.value) {
        await deleteCloudinaryImage(existingSetting.value);
      }

      await prisma.siteSetting.upsert({
        where: { key: 'hero_image' },
        update: { value: heroImage },
        create: { key: 'hero_image', value: heroImage }
      });
    }
    res.json({ message: 'Settings updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update settings' });
  }
};
