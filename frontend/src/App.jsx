import React from 'react';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Header */}
      <header className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            Greeshma K — Deep Learning & Backend Developer
          </h1>

          <nav className="flex items-center gap-5 text-sm">
            <a href="#projects" className="hover:text-indigo-600 transition">Projects</a>
            <a href="#experience" className="hover:text-indigo-600 transition">Experience</a>
            <a href="#contact" className="hover:text-indigo-600 transition">Contact</a>

            {/* Social Links */}
            <a
              href="https://linkedin.com/in/your-linkedin-username"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-indigo-600 transition text-lg"
              title="LinkedIn Profile"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/your-github-username"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-indigo-600 transition text-lg"
              title="GitHub Profile"
            >
              <FaGithub />
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-6 space-y-16">
        <Home />
        <Projects />
        <Experience />
      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-sm border-t border-gray-200 dark:border-gray-700">
        <p className="text-gray-600 dark:text-gray-400">
          Built with ❤️ using React + Node.js •{' '}
  <a
  href="/Greeshma_K_Resume.pdf"
  download
  target="_blank"
  rel="noopener noreferrer"
  className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
>
  Download Resume
</a>

        </p>
      </footer>
    </div>
  );
}
