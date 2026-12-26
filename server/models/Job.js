
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    company: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    location: {
      type: String,
      required: true
    },
    workplace: {
      type: String,
      enum: ["Remote", "On-site", "Hybrid"],
      default: "On-site"
    },
    type: {
      type: String,
      enum: ["Full-time", "Part-time", "Internship", "Contract"],
      required: true
    },
    salary: {
      type: String,
      default: "Not disclosed"
    },
    skills: [{
      type: String,
      trim: true
    }],
    experience: {
      type: String,
      default: "Fresher"
    },
    applicationDeadline: {
      type: Date
    },
    recruiter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
