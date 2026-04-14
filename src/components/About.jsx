import { motion } from 'framer-motion';
import { resume } from '../constants/resume';
import { FiAward, FiBookOpen, FiLayers } from 'react-icons/fi';

function About() {
  return (
    <section id="about" className="mt-24">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400">About</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Professional summary</h2>
        </div>
        <p className="max-w-xl text-slate-400 sm:text-right">
          I’m focused on translating modern designs into performant, accessible user interfaces while building a
          flexible component-driven codebase.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="grid gap-8 lg:grid-cols-[1.4fr_1fr]"
      >
        <div className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-8 shadow-soft">
          <p className="text-slate-300 leading-8">
            {resume.objective} I have practical experience with front-end internships and I am eager to apply modern
            frontend engineering best practices in production-ready web applications.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-800 bg-slate-950/60 p-5">
              <FiLayers className="text-sky-400" size={22} />
              <h3 className="mt-4 font-semibold text-white">Design systems</h3>
              <p className="mt-2 text-sm text-slate-400">Experience building reusable UI with Tailwind and component libraries.</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950/60 p-5">
              <FiBookOpen className="text-emerald-400" size={22} />
              <h3 className="mt-4 font-semibold text-white">Learning mindset</h3>
              <p className="mt-2 text-sm text-slate-400">Fast learner with a history of internship growth and practical development projects.</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950/60 p-5">
              <FiAward className="text-fuchsia-400" size={22} />
              <h3 className="mt-4 font-semibold text-white">Reliable execution</h3>
              <p className="mt-2 text-sm text-slate-400">Strong communication, teamwork, and time management from professional experience.</p>
            </div>
          </div>
        </div>

        <div className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-8 shadow-soft">
          <h3 className="text-xl font-semibold text-white">Resume highlights</h3>
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl bg-slate-950/80 p-5">
              <p className="text-sm text-slate-400">Education</p>
              <p className="mt-2 text-white">{resume.education.degree}, {resume.education.institution}</p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-5">
              <p className="text-sm text-slate-400">Experience</p>
              <p className="mt-2 text-white">Frontend internships at InvoZone Pvt Ltd and Revolving Games.</p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-5">
              <p className="text-sm text-slate-400">Certifications</p>
              <ul className="mt-2 space-y-2 text-white">
                {resume.certifications.map((cert) => (
                  <li key={cert} className="list-disc pl-4 text-sm text-slate-300">
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default About;
