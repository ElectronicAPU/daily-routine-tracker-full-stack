import { Router } from "express"
import * as routineController from "../controllers/routinne.controller.js"

const router = Router()

router.get("/list", routineController.getAllRoutines)
router.post("/add-routine", routineController.addRoutine)
router.delete("/delete-routine", routineController.deleteRoutine)


export default router