import { Router } from 'express';
import * as SettingController from '../controllers/settings';
import { upload } from '../services/imageUpload';

const router = Router();

router.get('/', SettingController.getSettings);
router.post('/', upload.single('hero_image'), SettingController.updateSettings);

export default router;
