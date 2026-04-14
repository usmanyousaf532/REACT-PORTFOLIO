import { motion } from 'framer-motion';
import { resume } from '../constants/resume';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

function Projects() {
  return (
    <section id="projects" className="mt-24">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Projects</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">Featured work</h2>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        {resume.projects.map((project) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-8 shadow-soft"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
              <div className="flex items-center gap-3 text-slate-400">
                <a href={project.live} target="_blank" rel="noreferrer" className="transition hover:text-white">
                  <FiExternalLink size={18} />
                </a>
                <a href={project.github} target="_blank" rel="noreferrer" className="transition hover:text-white">
                  <FiGithub size={18} />
                </a>
              </div>
            </div>
            <p className="mt-6 text-slate-300 leading-7">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {project.tech.map((tool) => (
                <span key={tool} className="rounded-full bg-slate-950/70 px-4 py-2 text-sm text-slate-300">
                  {tool}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
