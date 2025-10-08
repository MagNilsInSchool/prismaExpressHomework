import "dotenv/config";
import express from "express";
import { usersRoute } from "./routes/usersRoute.ts";

const app = express();

const PORT = 1338;
app.use(express.json());
app.use("/users", usersRoute);
app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
