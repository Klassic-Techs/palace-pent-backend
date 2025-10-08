import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// GET all gallery items
export const getAllGallery = async (req, res) => {
    try {
        const galleries = await prisma.gallery.findMany({
            orderBy: {
                title: 'asc',
            },
        });

        res.status(200).json({
            success: true,
            count: galleries.length,
            data: galleries,
        });
    } catch (error) {
        console.error('Error fetching galleries:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch gallery items',
            error: error.message,
        });
    }
};
