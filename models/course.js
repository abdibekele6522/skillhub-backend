const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  instructor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  thumbnail: { type: String, required: true },
  price: { type: Number, required: true },
  rating: { type: Number, default: 0 },
  lessons: [
    {
      title: String,
      videoUrl: String
    }
  ]
}, { timestamps: true });

module.exports = mongoose.models.Course || mongoose.model("Course", courseSchema);