import express from "express";
import {
  createTask,
  listTasks,
  startTask,
  stopTask,
  getTask,
  exportCsv
} from "../controllers/taskController.js";
import { authMiddleware } from "../utils/authMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", createTask);
router.get("/", listTasks);
router.get("/export/csv", exportCsv);
router.get("/:id", getTask);

router.post("/:id/start", startTask);
router.post("/:id/stop", stopTask);

export default router;
