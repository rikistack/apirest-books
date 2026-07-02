import { getBooks } from "../controllers/books.controller.js";
import express from 'express';

const router = express.Router();


router.get('/', getBooks);

export default router;

