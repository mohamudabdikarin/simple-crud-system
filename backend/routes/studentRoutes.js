import express from 'express';
import { getAll, create, update, remove } from '../controllers/studentController.js';
import protect from '../middleware/auth.js';

const router = express.Router();


// all students routes are protected
router.use(protect); 

router.get('/', getAll);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);


export default router;
