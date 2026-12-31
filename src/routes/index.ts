import { Router } from "express";

import iconsRouter from "./icons";

const router = Router();

router.use(iconsRouter);

export default router;
