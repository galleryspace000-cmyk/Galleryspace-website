import { Router } from 'express';
import * as ArtworkController from '../controllers/artworks';
import { upload } from '../services/imageUpload';

const router = Router();

router.get('/', ArtworkController.getArtworks);
router.get('/:id', ArtworkController.getArtworkById);
router.post('/', upload.single('image'), ArtworkController.createArtwork);
router.put('/:id', upload.single('image'), ArtworkController.updateArtwork);
router.delete('/:id', ArtworkController.deleteArtwork);

export default router;
