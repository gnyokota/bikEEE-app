import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

const app = express();
app.use(express.json());
app.use(cors());

const PORT = (process.env.PORT as string) || 5000;

app.get("/", (req: Request, res: Response) => {
  res.send("Hi someone");
});

app.listen(PORT, () => {
  console.log(`server running on port:${PORT}`);
});

// docker-compose up
// docker-compose down -v
// docker ps
//docker inspect postgresID
