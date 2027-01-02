import { Menu, Moon, Sun } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, stagger } from 'motion/react';
import { NavLink, useLocation, useNavigate } from 'react-router';
import { useRefs } from '../contexts/RefProvider';

type SectionKey = 'projects' | 'experience' | 'about';

type NavLink =
  | { name: string; section: SectionKey }
  | { name: string; href: string; download?: string };

const navLinks: NavLink[] = [
  { name: 'Projects', section: 'projects' },
  { name: 'Experience', section: 'experience' },
  { name: 'Blog', href: '/blog' },
  { name: 'About', section: 'about' },
  { name: 'Resume', href: '/resume.pdf', download: 'resume.pdf' },
];

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains('dark'),
  );

  const location = useLocation();
  const navigate = useNavigate();

  const refs = useRefs();
  const pendingSection = useRef<SectionKey | null>(null);

  useEffect(() => {
    const target = (location.state as { scrollTo?: SectionKey } | null)
      ?.scrollTo;
    if (!target) return;
    refs[target].current?.scrollIntoView({ behavior: 'smooth' });
    navigate('.', { replace: true, state: null });
  });

  const scrollTo = (key: SectionKey) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: key } });
      return;
    }
    refs[key].current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Motion resets the scroll position when the menu starts closing, which
  // cancels a smooth scroll, so wait until the menu has finished closing.
  const scrollAfterClose = (key: SectionKey) => {
    pendingSection.current = key;
    setMenuOpen(false);
  };

  const handleMenuClosed = () => {
    const key = pendingSection.current;
    pendingSection.current = null;
    if (key) scrollTo(key);
  };

  const list = {
    open: {
      height: 'auto',
      transition: {
        delayChildren: stagger(0.075),
      },
    },
    closed: { height: 0 },
  };

  const item = {
    open: { opacity: 1, y: 0 },
    closed: { opacity: 0, y: -12 },
  };

  useEffect(() => {
    const closeMenu = () => {
      setMenuOpen(false);
    };

    addEventListener('resize', closeMenu);

    return () => removeEventListener('resize', closeMenu);
  }, []);

  function toggleDarkMode() {
    const next = !isDark;
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', next ? 'dark' : 'light');
    setIsDark(next);
  }

  return (
    <div className='w-full bg-surface-raised'>
      <div className='flex justify-between items-center z-2 bg-surface-raised p-5 font-inter border-b border-line'>
        <NavLink className='font-grotesk font-semibold' to='/'>
          Jordan Fulawka
        </NavLink>

        <div className='flex items-center gap-4'>
          <div className='hidden md:flex gap-5 font-main text-sm items-center font-medium'>
            {navLinks.map((navLink) =>
              'section' in navLink ? (
                <button
                  key={navLink.name}
                  className='text-ink'
                  onClick={() => scrollTo(navLink.section)}
                >
                  {navLink.name}
                </button>
              ) : navLink.name === 'Resume' ? (
                <a
                  key={navLink.name}
                  className={
                    navLink.name === 'Resume' ? 'text-sky-deep' : 'text-ink'
                  }
                  href={navLink.href}
                  download={navLink.download}
                >
                  {navLink.name}
                </a>
              ) : (
                <NavLink key={navLink.name} to='/blog'>
                  {navLink.name}
                </NavLink>
              ),
            )}
          </div>
          <button
            onClick={toggleDarkMode}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className='p-2 rounded-lg border border-line text-ink-muted cursor-pointer transition-colors hover:bg-sky-soft hover:text-sky-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring'
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <AnimatePresence>
            <motion.button
              onClick={() => {
                pendingSection.current = null;
                setMenuOpen((prev) => !prev);
              }}
              animate={{ transform: menuOpen ? 'rotate(90deg)' : 'rotate(0)' }}
              initial={{ transform: 'rotate(0)' }}
              exit={{ transform: 'rotate(0)' }}
              className='md:hidden'
            >
              <Menu />
            </motion.button>
          </AnimatePresence>
        </div>
      </div>
      <AnimatePresence onExitComplete={handleMenuClosed}>
        {menuOpen && (
          <motion.ul
            variants={list}
            initial='closed'
            animate='open'
            exit='closed'
            className='overflow-hidden font-grotesk'
          >
            {navLinks.map((navLink) => {
              return 'section' in navLink ? (
                <motion.li
                  key={navLink.name}
                  variants={item}
                  className='p-2 border-b border-line hover:bg-sky-soft transition-all duration-300 text-sm font-medium cursor-pointer'
                  onClick={() => scrollAfterClose(navLink.section)}
                >
                  {navLink.name}
                </motion.li>
              ) : (
                <motion.li
                  key={navLink.name}
                  variants={item}
                  className={`p-2 border-b border-line hover:bg-sky-soft transition-all duration-300 text-sm font-medium cursor-pointer ${navLink.name === 'Resume' ? 'text-sky-deep' : 'text-ink'}`}
                >
                  <a href={navLink.href} download={navLink.download}>
                    {navLink.name}
                  </a>
                </motion.li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Nav;
