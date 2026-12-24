import { type Request, type Response, Router } from "express";
import routineRoutes from "./routine.routes.js";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.json({ success: true, message: "API is working." });
});

router.use("/routine", routineRoutes);

export default router;
