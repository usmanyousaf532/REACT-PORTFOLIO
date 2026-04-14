import { motion } from 'framer-motion';
import Scene from './Canvas/Scene';
import { resume } from '../constants/resume';
import { FiArrowRight } from 'react-icons/fi';

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-6 pt-14 sm:px-8">
      <div className="absolute inset-0 bg-hero-gradient opacity-70" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-12 py-24 lg:flex-row lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <p className="mb-4 text-sm uppercase tracking-[0.32em] text-sky-400">Welcome to my portfolio</p>
          <h1 className="text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Hi, I’m {resume.personal.name}.
          </h1>
          <p className="mt-6 max-w-xl text-slate-300 sm:text-lg">
            {resume.objective} I build responsive interfaces with React and Tailwind, and I enjoy adding subtle motion
            and 3D depth to modern web experiences.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center rounded-2xl bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-50"
            >
              View Projects              <FiArrowRight className="ml-3" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-2xl border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
            >
              Contact Me
            </a>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[28px] border border-slate-800 bg-slate-900/90 p-5 shadow-soft">
              <p className="text-sm text-slate-400">Location</p>
              <p className="mt-2 font-semibold text-white">{resume.personal.location}</p>
            </div>
            <div className="rounded-[28px] border border-slate-800 bg-slate-900/90 p-5 shadow-soft">
              <p className="text-sm text-slate-400">Role</p>
              <p className="mt-2 font-semibold text-white">{resume.personal.role}</p>
            </div>
            <div className="rounded-[28px] border border-slate-800 bg-slate-900/90 p-5 shadow-soft">
              <p className="text-sm text-slate-400">Education</p>
              <p className="mt-2 font-semibold text-white">{resume.education.degree}</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="relative h-[520px] w-full rounded-[46px] border border-slate-800 bg-slate-950/80 shadow-soft lg:w-[560px]"
        >
          <Scene />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
