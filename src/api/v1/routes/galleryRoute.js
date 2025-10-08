import express from 'express';
import { getAllGallery } from '../controllers/galleryController.js';

const router = express.Router();

router.get('/', getAllGallery);

export default router;
