
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  applyForJob,
  getJobApplicants,
  updateApplicationStatus,
  getMyApplications
} = require("../controllers/applicationController");

router.post("/:jobId", protect, applyForJob);
router.get("/job/:jobId", protect, getJobApplicants);
router.patch("/:applicationId/status", protect, updateApplicationStatus);
router.get("/my-applications", protect, getMyApplications);

module.exports = router;
