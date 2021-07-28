import express from "express";
import { getAllOverviews } from "../controller/overviewController";

const router = express.Router();

router.get("/", getAllOverviews);

export default router;
