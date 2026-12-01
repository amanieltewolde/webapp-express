import { Router } from "express";
import prisma from "../lib/prisma.js";


const router = Router();

//Index 
router.get('/', async (req, res) => {
    const genres = await prisma.genre.findMany({
        select: {
            id: true,
            name: true,
        }
    },
    );

    res.json(genres);
})

export default router
