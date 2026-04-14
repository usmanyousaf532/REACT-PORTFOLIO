import { motion } from 'framer-motion';
import { resume } from '../constants/resume';

function Experience() {
  return (
    <section id="experience" className="mt-24">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Experience</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">Professional timeline</h2>
      </div>
      <div className="space-y-8">
        {resume.experience.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-8 shadow-soft"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{item.company} · {item.location}</p>
              </div>
              <span className="rounded-full bg-slate-950/70 px-4 py-2 text-sm text-slate-300">{item.range}</span>
            </div>
            <ul className="mt-6 space-y-3 list-disc pl-5 text-slate-300">
              {item.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
