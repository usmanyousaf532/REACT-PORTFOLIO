import { motion } from 'framer-motion';
import { resume } from '../constants/resume';
import { FiMail, FiMapPin, FiLink } from 'react-icons/fi';

function Contact() {
  return (
    <section id="contact" className="mt-24">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Get in touch</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">Contact</h2>
      </div>
      <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-8 shadow-soft"
        >
          <p className="text-slate-300 leading-8">
            Want to discuss a project, internship opportunity, or collaboration? Send a message and I’ll get back to you soon.
          </p>
          <div className="mt-10 space-y-5">
            <div className="flex items-center gap-4 rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
              <FiMail className="text-sky-400" size={20} />
              <div>
                <p className="text-sm text-slate-400">Email</p>
                <p className="font-medium text-white">{resume.personal.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
              <FiMapPin className="text-emerald-400" size={20} />
              <div>
                <p className="text-sm text-slate-400">Location</p>
                <p className="font-medium text-white">{resume.personal.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
              <FiLink className="text-fuchsia-400" size={20} />
              <div>
                <p className="text-sm text-slate-400">Online</p>
                <p className="font-medium text-white">LinkedIn & GitHub profiles available above.</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-8 shadow-soft"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-slate-300">
              Name
              <input
                type="text"
                placeholder="Your name"
                className="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-sky-400"
              />
            </label>
            <label className="block text-sm text-slate-300">
              Email
              <input
                type="email"
                placeholder="Your email"
                className="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-sky-400"
              />
            </label>
          </div>
          <label className="mt-4 block text-sm text-slate-300">
            Message
            <textarea
              rows="5"
              placeholder="Tell me about your project"
              className="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-sky-400"
            />
          </label>
          <button
            type="submit"
            className="mt-6 inline-flex items-center justify-center rounded-3xl bg-sky-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            Send message
          </button>
        </motion.form>
      </div>
    </section>
  );
}

export default Contact;
