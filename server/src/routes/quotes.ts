import { Router } from 'express';
import * as QuoteController from '../controllers/quotes';

const router = Router();

router.get('/', QuoteController.getQuotes);
router.post('/', QuoteController.createQuote);
router.put('/:id', QuoteController.updateQuote);
router.delete('/:id', QuoteController.deleteQuote);

export default router;
