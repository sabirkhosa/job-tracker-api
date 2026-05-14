import express from "express";

import middleware from "../middleware/auth.middleware.js";

import {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob
} from "../controllers/job.controller.js";
const router = express.Router();

router.post("/", middleware, createJob);

router.get("/", middleware, getJobs);

router.get("/:id", middleware, getJobById);

router.put("/:id", middleware, updateJob);

router.delete("/:id", middleware, deleteJob);

export default router;
