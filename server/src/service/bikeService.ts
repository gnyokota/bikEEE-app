import { Request, Response } from "express";

import { OverviewData, jsonOverviewData } from "../bikeOverviewData";

type GetAllData = () => OverviewData[];

export const getAllOverviews = async (req: Request, res: Response) => {
  try {
    res.json(await jsonOverviewData);
  } catch (error) {
    res.status(404).json({ msg: "No items found" });
  }
};
