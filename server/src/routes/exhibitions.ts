import { Router } from 'express';
import * as ExhibitionController from '../controllers/exhibitions';
import { upload } from '../services/imageUpload';

const router = Router();

router.get('/', ExhibitionController.getExhibitions);
router.get('/:id', ExhibitionController.getExhibitionById);
router.post('/', upload.fields([{name: 'coverImage', maxCount: 1}, {name: 'detailImage', maxCount: 1}]), ExhibitionController.createExhibition);
router.put('/:id', upload.fields([{name: 'coverImage', maxCount: 1}, {name: 'detailImage', maxCount: 1}]), ExhibitionController.updateExhibition);
router.delete('/:id', ExhibitionController.deleteExhibition);

export default router;
