import dotenv from "dotenv";
import express from "express";
import { connectDB } from "./src/config/db.config.js";
import { API_ROUTE } from "./src/constant/route.constant.js";
import { approuter } from "./src/router/index.router.js";
import { morganLogger } from "./src/utils/morgan.utils.js";
const env = dotenv.config();

if (env.error) {
  throw env.error;
} else {
  console.log(`Environment is Setted`);
}
connectDB();

const PORT = process.env.PORT;
const app = express();

app.use(express.json());
app.use(morganLogger);  //used to log all the api requst and response made ...

app.use(API_ROUTE, approuter);

app.listen(PORT, () => {
  console.log(`Server is Running at ${PORT}`);
});
