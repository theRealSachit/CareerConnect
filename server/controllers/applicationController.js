
const Application = require("../models/Application");
const Job = require("../models/Job");

const applyForJob = async (req, res) => {
  try {
    const { coverLetter } = req.body;

    if (req.user.role !== "student") {
      return res.status(403).json({
        success: false,
        message: "Only students can apply for jobs."
      });
    }

    const job = await Job.findOne({
      _id: req.params.jobId,
      isActive: true
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found."
      });
    }

    const existingApplication = await Application.findOne({
      job: job._id,
      applicant: req.user.id
    });

    if (existingApplication) {
      return res.status(409).json({
        success: false,
        message: "You have already applied for this job."
      });
    }

    const application = await Application.create({
      job: job._id,
      applicant: req.user.id,
      coverLetter
    });

    return res.status(201).json({
      success: true,
      message: "Application submitted successfully.",
      application
    });
  } catch (error) {
    console.error("Apply for job error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit application."
    });
  }
};


const getJobApplicants = async (req, res) => {
  try {
    if (req.user.role !== "recruiter") {
      return res.status(403).json({
        success: false,
        message: "Only recruiters can view applicants."
      });
    }

    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found."
      });
    }

    if (job.recruiter.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You can only view applicants for your own jobs."
      });
    }

    const applications = await Application.find({
      job: job._id
    })
      .populate("applicant", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: applications.length,
      applications
    });
  } catch (error) {
    console.error("Get applicants error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch applicants."
    });
  }
};


const updateApplicationStatus = async (req, res) => {
  try {
    if (req.user.role !== "recruiter") {
      return res.status(403).json({
        success: false,
        message: "Only recruiters can update application status."
      });
    }

    const { status } = req.body;

    if (!["Pending", "Shortlisted", "Rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status."
      });
    }

    const application = await Application.findById(req.params.applicationId)
      .populate("job");

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found."
      });
    }

    if (application.job.recruiter.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You can only update applications for your own jobs."
      });
    }

    application.status = status;
    await application.save();

    return res.status(200).json({
      success: true,
      message: "Application status updated successfully.",
      application
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update application status.",
      error: error.message
    });
  }
};


const getMyApplications = async (req, res) => {
  try {
    if (req.user.role !== "student") {
      return res.status(403).json({
        success: false,
        message: "Only students can view their applications."
      });
    }

    const applications = await Application.find({
      applicant: req.user.id
    })
      .populate("job", "title company location type workplace salary")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: applications.length,
      applications
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch your applications."
    });
  }
};



module.exports = { applyForJob, getJobApplicants, updateApplicationStatus, getMyApplications };
