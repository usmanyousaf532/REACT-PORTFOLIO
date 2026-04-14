import { motion } from 'framer-motion';
import { resume } from '../constants/resume';

function Skills() {
  return (
    <section id="skills" className="mt-24">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Skills</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">Core tech stack</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {resume.skills.map((skill) => (
          <motion.div
            key={skill.title}
            whileHover={{ y: -6 }}
            className="group rounded-[30px] border border-slate-800 bg-slate-900/80 p-7 shadow-soft transition"
          >
            <h3 className="mb-4 text-xl font-semibold text-white">{skill.title}</h3>
            <div className="space-y-3">
              {skill.items.map((item) => (
                <span
                  key={item}
                  className="inline-flex rounded-full border border-slate-800 bg-slate-950/60 px-4 py-2 text-sm text-slate-300 transition group-hover:bg-slate-800"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
