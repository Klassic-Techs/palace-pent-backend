
import express from 'express';
import feedRoute from './feedRoute.js';
import galleryRoute from './galleryRoute.js';
const API_VERSION = '/api/v1';
const v1Router = express.Router();



const routes = [


    {
        path: '/feeds',
        route: feedRoute
    },

    {
        path: '/galleries',
        route: galleryRoute
    }

];


routes.forEach(({ path, route }) => {
    v1Router.use(`${API_VERSION}${path}`, route);
});


v1Router.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

export { v1Router };
