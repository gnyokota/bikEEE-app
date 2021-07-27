import { Request, Response } from "express";
import { truncateSync } from "fs";

import bikeOverview, { BikeOverviewSchema } from "../db/schemas/bikeSchema";

type GetAllData = () => Promise<BikeOverviewSchema[]>;

const getAllDataService: GetAllData = () => {
  return bikeOverview.find().exec();
};

export const getAllOverviews = async (req: Request, res: Response) => {
  try {
    res.json(await getAllDataService());
  } catch (error) {
    res.status(404).json({ msg: "No items found" });
  }
};
