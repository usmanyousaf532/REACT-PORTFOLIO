import { resume } from '../constants/resume';

function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/90 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 text-slate-400 sm:px-8 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {resume.personal.name}. All rights reserved.</p>
        <div className="flex flex-wrap gap-4 text-sm">
          <a href={resume.personal.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-white">
            LinkedIn
          </a>
          <a href={resume.personal.github} target="_blank" rel="noreferrer" className="transition hover:text-white">
            GitHub
          </a>
          <a href={`mailto:${resume.personal.email}`} className="transition hover:text-white">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
