import { Request, Response } from 'express';
import prisma from '../prisma';

export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    // VERY simple static generic auth for demo purposes since we don't have JWT implemented yet
    // In production, use bcrypt + JWT.
    
    // Check if user exists or master shortcut
    if (username === 'admin' && password === 'galleryspace') {
      return res.json({ token: 'dummy-jwt-token-for-admin', user: { username: 'admin' } });
    }
    
    const user = await prisma.user.findUnique({ where: { username } });
    if (!user || user.password !== password) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    res.json({ token: 'dummy-jwt-token-for-admin', user: { username: user.username } });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
};
