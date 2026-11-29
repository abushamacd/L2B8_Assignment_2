import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { sendRes } from "./utils/sendRes";
import routers from "./routes";

const app: Application = express();

// Data API
app.use("/api/v1", routers);

// Testing API
app.get("/", (req: Request, res: Response) => {
  sendRes(res, {
    statusCode: 200,
    success: true,
    message: "+++ 🎉 EventHive Running Successfully +++",
    data: null,
  });
});

export default app;
