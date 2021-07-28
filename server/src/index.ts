import express from "express";
import cors from "cors";

import router from "./routers/overviewRouters";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/v1/overviews", router);

export default app;
