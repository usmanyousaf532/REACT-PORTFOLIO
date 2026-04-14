import { useState } from 'react';
import { resume } from '../constants/resume';
import { FiMenu, FiX } from 'react-icons/fi';

const links = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8">
        <a href="#home" className="text-lg font-semibold tracking-tight text-slate-100">
          M Usman Yousaf
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="text-sm text-slate-300 transition hover:text-white"
            >
              {item}
            </a>
          ))}
        </div>
        <button
          className="inline-flex items-center rounded-full border border-slate-700 p-3 text-slate-300 transition hover:border-slate-500 hover:text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </nav>
      {open && (
        <div className="flex flex-col gap-4 bg-slate-950/95 px-6 pb-6 text-slate-300 md:hidden">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="rounded-xl px-4 py-3 transition hover:bg-slate-900 hover:text-white"
              onClick={() => setOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;