import React from 'react'
import { motion } from 'framer-motion'
import { FaLinkedin, FaGithub } from 'react-icons/fa'

export default function Home(){
  return (
    <section className="my-12">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <motion.h2 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y:0, opacity:1 }} 
            transition={{ duration: .6 }} 
            className="text-4xl font-extrabold text-gray-900"
          >
          <span className="text-indigo-600">Hi- I'm Greeshma K</span>
          </motion.h2>
          
          <p className="mt-4 text-lg text-white-700">
            I’m a backend-focused developer passionate about building robust and efficient systems.
            Currently exploring full-stack development and AI integration.
          </p>


          {/* Social Links */}
          <div className="mt-6 flex gap-4">
            <a href="https://www.linkedin.com/in/greeshma-k-8a9533309/" target="_blank" rel="noreferrer" className="text-indigo-600 hover:text-indigo-800 text-2xl">
              <FaLinkedin />
            </a>
            <a href="https://github.com/Greeshmanichu" target="_blank" rel="noreferrer" className="text-gray-800 hover:text-black text-2xl">
              <FaGithub />
            </a>
          </div>
        </div>

        <div>
          <div className="rounded-2xl p-6 bg-[#1E1E2F] border border-[#4F46E5] shadow-lg hover:bg-[#2A2950] transition-all duration-300">
            <p className="font-semibold text-indigo-400 mb-3">Tech Stack</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {['Node.js','Express','MongoDB','React','Tailwind','Vercel','Render'].map(t => (
                <span 
                  key={t} 
                  className="px-3 py-1 bg-white border border-indigo-200 rounded-full text-sm text-indigo-700 shadow-sm"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
