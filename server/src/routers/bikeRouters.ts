import express from "express";
import { getAllOverviews } from "../service/bikeService";

const router = express.Router();

router.get("/", getAllOverviews);

export default router;
