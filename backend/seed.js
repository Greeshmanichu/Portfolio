import mongoose from "mongoose";
import dotenv from "dotenv";
import Project from "./models/Project.js";

dotenv.config();

const projects = [
  {
    title: "Portfolio Website",
    description: "A full-stack portfolio built with React, Node.js, and MongoDB.",
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    liveLink: "https://your-portfolio.vercel.app",
    githubLink: "https://github.com/yourusername/portfolio",
    image: "https://via.placeholder.com/300x200",
  },
  {
    title: "Whispers of Lenguage: Bridinging Tulu and Kannada",
    description: "Built an app which recognizes and translates handwritten tulu characters to Kannada using deep learning",
    techStack: ["Python", "Deep Learning", "TensorFlow"],
    liveLink: "#",
    githubLink: "https://github.com/yourusername/api-automation-tool",
    image: "https://via.placeholder.com/300x200",
  },
];

async function seedData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Project.deleteMany({});
    await Project.insertMany(projects);
    console.log("✅ Projects seeded successfully!");
    mongoose.connection.close();
  } catch (error) {
    console.error("❌ Error seeding data:", error);
    process.exit(1);
  }
}

seedData();
