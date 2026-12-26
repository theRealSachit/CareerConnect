
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const recruiterOnly = require("../middleware/recruiterMiddleware");

const {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob
} = require("../controllers/jobController");

router.get("/", getAllJobs);
router.get("/:id", getJobById);

router.post("/", protect, recruiterOnly, createJob);
router.put("/:id", protect, recruiterOnly, updateJob);
router.delete("/:id", protect, recruiterOnly, deleteJob);

module.exports = router;
