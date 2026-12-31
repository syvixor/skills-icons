import app from "./app";
import { config } from "./config";
import { logger } from "./lib/logger";

if (require.main === module) {
    app.listen(config.port, () => {
        logger.success(`Server listening on http://localhost:${config.port}`);
    });
}

export default app;
