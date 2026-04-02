import express from "express";
import { requestLogger } from "./middlewares/requestLogger.js";
import { notFound } from "./middlewares/notFound.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import routes from "./routes/index.js";
import { mountSwagger } from "./openapi/swagger.js";
export function createApp() {
    const app = express();
    mountSwagger(app);
    app.use(express.json());
    app.use(requestLogger);
    app.use(routes);
    app.use(notFound);
    app.use(errorHandler);
    return app;
}
//# sourceMappingURL=app.js.map