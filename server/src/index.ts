import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

import router from "./routers/bikeRouters";
import { migrateData } from "./db/migration/bikeDataMigration";

const app = express();
app.use(express.json());
app.use(cors());

const PORT = (process.env.PORT as string) || 5000;

app.use("/api/v1/overview", router);

const options = {
  useNewUrlParser: true,
  useCreateIndex: true,
  useUnifiedTopology: true,
};

mongoose
  .connect("mongodb://mongo:27017/node-mongo", options)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`server running on port:${PORT}`);
      console.log("  Press CTRL-C to stop\n");
    });

    migrateData();
  })
  .catch((error: Error) => {
    console.log(`“DB Connection Error: ${error.message}”`);
    process.exit(1);
  });

// docker-compose up
// docker-compose down -v
// docker ps
//docker inspect postgresID
