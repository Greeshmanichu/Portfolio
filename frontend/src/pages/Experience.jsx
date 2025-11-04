import React from "react";
import { motion } from "framer-motion";
import { FaCertificate, FaBriefcase } from "react-icons/fa";

export default function Experience() {
  return (
    <section id="experience" className="my-12">
      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-indigo-600 mb-6"
      >
        Internship & Certifications
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Internship Card */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="p-6 rounded-2xl shadow-md bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-gray-800 dark:to-gray-700"
        >
          <div className="flex items-center gap-3 mb-3">
            <FaBriefcase className="text-indigo-600 text-xl" />
            <h3 className="text-lg font-semibold">Project Intern</h3>
          </div>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <strong>Organization:</strong> Dhaarini AI Tech Research Academy, Bangalore
          </p>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <strong>Duration:</strong> 3 Months (2025)
          </p>
          <p className="mt-3 text-gray-700 dark:text-gray-300 text-sm">
            • Completed a Deep Learning internship focused on <strong>“Bridging the Linguistic Gap: A Deep Learning Approach to Tulu–Kannada Translation.”</strong><br/>
            • Designed and trained models for handwritten script-level translation.<br/>
            • Handled dataset preparation, preprocessing, and model fine-tuning to achieve high accuracy in multilingual mapping.
          </p>
        </motion.div>

        {/* Certification Card */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="p-6 rounded-2xl shadow-md bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-gray-800 dark:to-gray-700"
        >
          <div className="flex items-center gap-3 mb-3">
            <FaCertificate className="text-indigo-600 text-xl" />
            <h3 className="text-lg font-semibold">Certifications</h3>
          </div>
          <ul className="list-disc ml-6 text-gray-700 dark:text-gray-300 text-sm space-y-2">
            <li>Infosys Springboard — Data Structures</li>
            <li>AWS — Data Engineering Virtual Internship</li>
            <li>Google — Android Developer Virtual Internship</li>
            <li>AICTE — Patent Course</li>
            <li>Accenture — Digital Skills: Artificial Intelligence</li>
            <li>Edunet Foundation — TechSaksham AI Program</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
