import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
import asyncHandler from 'express-async-handler';



export const initAPI = (req, res) => {
    res.json({
        status: "ok",
        message: "You probaly shouldn't be here, but....",
        version: "1.0.0",
        Dev: "Klassic Techs",
    });
};
