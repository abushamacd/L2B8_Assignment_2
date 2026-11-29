import app from "./app";
import { initDB } from "./config/db";
import config from "./config/env";

const main = async () => {
  initDB();
  app.listen(config.port, () => {
    const message =
      config.env === "development"
        ? `==== 🎉 EventHive is running on http://localhost:${config.port} ====`
        : `Test on deployed live server`;
    console.log(message);
  });
};

main();
