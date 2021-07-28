import { Request, Response } from "express";

import { getSortedByFrequency } from "../service/overviewFilter";

export const getAllOverviews = async (req: Request, res: Response) => {
  try {
    const data = await getSortedByFrequency();

    if (data.length === 0) {
      res.status(404).json({ msg: "No item found" });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ msg: "Internal server error" });
  }
};
