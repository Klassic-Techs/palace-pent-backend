import express from "express";
import { getFeed, getFeedByCategory, addFeed } from "../controllers/feedController.js";


const router = express.Router();

router.get("/all", getFeed);

router.get("/category/:category", getFeedByCategory);


//admin protected route
router.post("/", addFeed);

export default router;
