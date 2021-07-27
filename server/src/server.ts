import app from "./index";
import dotenv from "dotenv";

dotenv.config();

const PORT = (process.env.PORT as string) || 5050;

const server = app.listen(PORT, () => {
  console.log(`server running on port:${PORT}`);
  console.log("  Press CTRL-C to stop\n");
});

export default server;
