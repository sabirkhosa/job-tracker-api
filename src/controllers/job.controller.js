import Job from "../models/job.model.js";
import mongoose from "mongoose";

import asyncHandler from "../utils/asyncHandler.js";

export const createJob = asyncHandler(async (req, res) => {
  const { title, company, location, status, notes } = req.body;

  console.log(req.body);

  const job = await Job.create({
    title,
    company,
    location,
    status,
    notes,
    user: req.user._id,
  });

  res.status(201).json(job);
});

export const getJobs = asyncHandler(
  async (req, res) => {

    const page = Number(req.query.page) || 1;

    const limit = Number(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    let query = {
      user: req.user._id,
    };

    if (req.query.status) {
      query.status = req.query.status;
    }

    if (req.query.search) {
      query.title = {
        $regex: req.query.search,
        $options: "i",
      };
    }

    const jobs = await Job.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalJobs =
      await Job.countDocuments(query);

    res.status(200).json({
      totalJobs,
      currentPage: page,
      totalPages: Math.ceil(
        totalJobs / limit
      ),
      jobs,
    });
  }
);

export const getJobById = asyncHandler(
  async (req, res) => {

    if (
      !mongoose.Types.ObjectId.isValid(
        req.params.id
      )
    ) {
      res.status(400);

      throw new Error("Invalid Job ID");
    }

    const job = await Job.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!job) {
      res.status(404);

      throw new Error("Job not found");
    }

    res.status(200).json(job);
  }
);

export const updateJob = asyncHandler(
  async (req, res) => {

    if (
      !mongoose.Types.ObjectId.isValid(
        req.params.id
      )
    ) {
      res.status(400);

      throw new Error("Invalid Job ID");
    }

    const job = await Job.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!job) {
      res.status(404);

      throw new Error("Job not found");
    }

    const updatedJob =
      await Job.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

    res.status(200).json(updatedJob);
  }
);

export const deleteJob = asyncHandler(
  async (req, res) => {

    if (
      !mongoose.Types.ObjectId.isValid(
        req.params.id
      )
    ) {
      res.status(400);

      throw new Error("Invalid Job ID");
    }

    const job = await Job.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!job) {
      res.status(404);

      throw new Error("Job not found");
    }

    await job.deleteOne();

    res.status(200).json({
      success: true,
      message: "Job deleted successfully",
    });
  }
);