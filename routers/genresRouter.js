import { Router } from "express";
import prisma from "../lib/prisma.js";
import { ro_MD } from "@faker-js/faker";
import isValidString from "../lib/utlities/isValidString.js";
import sendErrors from "../lib/utlities/sendErrors.js";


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

// Store
router.post('/', async (req, res) => {
    const { name } = req.body

    if (!isValidString(name)) return sendErrors(res, 400, 'Name is a required data')

    const newGenre = await prisma.genre.create({
        data: {
            name,
        }
    })

    res.status(201).json(newGenre)
})

export default router
