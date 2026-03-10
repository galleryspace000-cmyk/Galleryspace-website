import { Router } from 'express';
import * as ArtistController from '../controllers/artists';
import { upload } from '../services/imageUpload';

const router = Router();

router.get('/', ArtistController.getArtists);
router.get('/:id', ArtistController.getArtistById);
router.post('/', upload.single('image'), ArtistController.createArtist);
router.put('/:id', upload.single('image'), ArtistController.updateArtist);
router.delete('/:id', ArtistController.deleteArtist);

export default router;
