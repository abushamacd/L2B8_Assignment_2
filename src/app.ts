import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { sendRes } from "./utils/sendRes";
import routers from "./routes";
import { globalErrorHandler } from "./middleware/globalErrorHandler";
import logger from "./utils/logger";

const app: Application = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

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

// Global error handle
app.use(globalErrorHandler);

export default app;
