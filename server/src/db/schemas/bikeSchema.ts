import { Schema, Document, model } from "mongoose";

export interface BikeOverviewSchema extends Document {
  ID: number;
  Make: string;
  Model: string;
  Price: number;
  UserID: number;
  Date: Date;
}

const BikeOverviewSchema = new Schema({
  ID: {
    type: String,
    required: true,
    unique: true,
  },
  Make: {
    type: String,
    require: true,
  },
  Model: {
    type: String,
    require: true,
  },
  Price: {
    type: String,
    required: true,
  },
  UserID: {
    type: String,
    required: true,
  },
  Date: {
    type: Date,
  },
});

export default model<BikeOverviewSchema>("bikeOverview", BikeOverviewSchema);
