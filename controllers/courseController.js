const Course = require("../models/course");

// Create Course
exports.createCourse = async (req, res) => {
  try {
    const { title, description, price } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Thumbnail is required" });
    }

    const course = await Course.create({
      title,
      description,
      price,
      thumbnail: req.file.path,
      instructor: req.user.id // will get from auth middleware
    });

    res.status(201).json({ message: "Course created successfully", course });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};