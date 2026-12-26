
const Job = require("../models/Job");

const createJob = async (req, res) => {
  try {
    const {
      title, company, description, location, workplace,
      type, salary, skills, experience, applicationDeadline
    } = req.body;

    if (!title || !company || !description || !location || !type) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields."
      });
    }

    const job = await Job.create({
      title,
      company,
      description,
      location,
      workplace,
      type,
      salary,
      skills,
      experience,
      applicationDeadline,
      recruiter: req.user.id
    });

    return res.status(201).json({
      success: true,
      message: "Job created successfully",
      job
    });
  } catch (error) {
    console.error("Create job error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create job"
    });
  }
};

const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ isActive: true })
      .populate("recruiter", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: jobs.length,
      jobs
    });
  } catch (error) {
    console.error("Get jobs error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch jobs"
    });
  }
};

const getJobById = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      isActive: true
    }).populate("recruiter", "name email");

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    return res.status(200).json({ success: true, job });
  } catch (error) {
    console.error("Get job details error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch job details"
    });
  }
};

const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job || !job.isActive) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    if (job.recruiter.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own jobs."
      });
    }

    const allowedFields = [
      "title", "company", "description", "location",
      "workplace", "type", "salary", "skills",
      "experience", "applicationDeadline"
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        job[field] = req.body[field];
      }
    });

    await job.save();

    return res.status(200).json({
      success: true,
      message: "Job updated successfully",
      job
    });
  } catch (error) {
    console.error("Update job error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update job"
    });
  }
};

const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job || !job.isActive) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    if (job.recruiter.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You can only delete your own jobs."
      });
    }

    job.isActive = false;
    await job.save();

    return res.status(200).json({
      success: true,
      message: "Job deleted successfully"
    });
  } catch (error) {
    console.error("Delete job error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete job"
    });
  }
};

module.exports = {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob
};
