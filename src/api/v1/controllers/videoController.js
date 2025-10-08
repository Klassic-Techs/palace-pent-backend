import asyncHandler from "express-async-handler";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();


export const getVideos = asyncHandler(async (req, res) => {
    const videos = await prisma.video.findMany({
        orderBy: { createdAt: "desc" },
    });

    res.status(200).json(videos);
});


export const getVideoById = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const video = await prisma.video.findUnique({
        where: { id },
    });

    if (!video) {
        return res.status(404).json({ message: "Video not found" });
    }

    res.status(200).json(video);
});


export const addVideo = asyncHandler(async (req, res) => {
    if (!req.user || req.user.role !== "ADMIN") {
        return res.status(403).json({ message: "Admins only" });
    }

    const { title, description, youtubeURL, thumbnailImageURL, category } = req.body;

    if (!title || !description || !youtubeURL || !thumbnailImageURL) {
        return res.status(400).json({ message: "All required fields must be filled" });
    }

    const newVideo = await prisma.video.create({
        data: { title, description, youtubeURL, thumbnailImageURL, category },
    });

    res.status(201).json(newVideo);
});
