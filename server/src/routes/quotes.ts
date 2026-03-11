import { Router } from 'express';
import * as QuoteController from '../controllers/quotes';
import { upload } from '../services/imageUpload';

const router = Router();

router.get('/', QuoteController.getQuotes);
router.post('/', upload.single('image'), QuoteController.createQuote);
router.put('/:id', upload.single('image'), QuoteController.updateQuote);
router.delete('/:id', QuoteController.deleteQuote);

export default router;
