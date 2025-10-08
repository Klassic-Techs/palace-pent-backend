import asyncHandler from "express-async-handler";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();


export const getFeed = asyncHandler(async (req, res) => {
    try {
        const feed = await prisma.feed.findMany({
            orderBy: { createdAt: "desc" },
        });

        res.status(200).json({
            success: true,
            count: feed.length,
            feed,
        });
    } catch (error) {
        console.error("Error fetching feed:", error);
        res.status(500).json({
            success: false,
            message: "Failed to load feed",
            error: error.message,
        });
    }
});


export const getFeedByCategory = asyncHandler(async (req, res) => {
    try {
        const { category } = req.params;

        if (!category) {
            return res.status(400).json({
                success: false,
                message: "Category parameter is required.",
            });
        }

        const feeds = await prisma.feed.findMany({
            where: { category: { equals: category, mode: "insensitive" } },
            orderBy: { createdAt: "desc" },
        });

        if (!feeds.length) {
            return res.status(404).json({
                success: false,
                message: `No feeds found for category: ${category}`,
            });
        }

        res.status(200).json({
            success: true,
            count: feeds.length,
            feeds,
        });
    } catch (error) {
        console.error("Error fetching feeds by category:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch feeds by category",
            error: error.message,
        });
    }
});



export const addFeed = asyncHandler(async (req, res) => {
    try {
        // Authorization check
        if (!req.user || req.user.role !== "ADMIN") {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admins only.",
            });
        }

        const { title, description, youtubeURL, thumbnailImageURL, category } = req.body;

        if (!title || !description || !youtubeURL || !thumbnailImageURL || !category) {
            return res.status(400).json({
                success: false,
                message: "All fields are required (title, description, youtubeURL, thumbnailImageURL, category).",
            });
        }

        // Valid categories (can match front-end dropdowns)
        const validCategories = [
            "PREACHINGS",
            "CHURCH",
            "PHROPHECY",
            "TEACHINGS",
            "SONGMINSTRATIONS",
            "TESTIMONY",
            "OTHERS",
        ];

        if (!validCategories.includes(category.toUpperCase())) {
            return res.status(400).json({
                success: false,
                message: `Invalid category. Must be one of: ${validCategories.join(", ")}`,
            });
        }

        const newFeed = await prisma.feed.create({
            data: {
                title,
                description,
                youtubeURL,
                thumbnailImageURL,
                category: category.toUpperCase(),
            },
        });

        res.status(201).json({
            success: true,
            message: "Feed item created successfully",
            feed: newFeed,
        });
    } catch (error) {
        console.error("Error adding feed:", error);
        res.status(500).json({
            success: false,
            message: "Failed to add feed item",
            error: error.message,
        });
    }
});
