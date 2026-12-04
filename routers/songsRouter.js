import { Router } from "express";
import { destroy, index, show, store, update } from "../controllers/songController.js";
import upload from "../middlewares/upload.js";

const router = Router();

// base URL /songs

//Index 
router.get('/', index)

//Show 
router.get('/:id', show)

//Store 
router.post('/', upload.single('image'), store)

//Update 
router.patch('/:id', upload.single('image'), update)

// Delete
router.delete('/:id', destroy)

export default router