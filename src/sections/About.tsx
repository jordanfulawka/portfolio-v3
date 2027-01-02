import { FiCheck, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { useRefs } from '../contexts/RefProvider';
import { useRef, useState } from 'react';

const EMAIL_ADDRESS = 'jordan.fulawka@outlook.com';

function About() {
  const { about } = useRefs();

  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | undefined>(undefined);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
      return;
    }
    setCopied(true);
    window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setCopied(false), 1000);
  }

  return (
    <div
      className='p-5 max-w-300 mx-auto md:flex md:items-center md:gap-10 mb-10'
      ref={about}
    >
      <div>
        <h2 className='font-heading font-bold text-2xl'>About</h2>
        <p className='text-ink-muted font-main mt-5'>
          I wrote my first program at 13, when I taught myself Python so I could
          build a bot that would automatically fish for me in Minecraft. It was
          supposed to watch the pixels on my screen and reel in when they
          changed. I worked tirelessly on it so that I could be the richest
          player on my server... it never worked, not even once.
        </p>
        <p className='text-ink-muted font-main mt-5'>
          I never did get rich, but I was hooked, and I've been building things
          ever since. Most of what I know came from picking a project I had no
          idea how to make, then figuring it out along the way. My stuff{' '}
          <em>usually</em> works now, though.
        </p>
        <p className='text-ink-muted font-main mt-5'>
          I also just like knowing how things work. If I use something every
          day, at some point I'll want to know what's going on underneath it,
          and I'll happily read a whole textbook to find out, even if I never
          end up needing it.
        </p>
        <p className='text-ink-muted font-main mt-5'>
          If you're into any of this too, or just want to talk about it, I'd
          love to hear from you.
        </p>
      </div>
      <div className='bg-surface-sunk flex flex-col gap-3 p-5 rounded-2xl mt-5 shrink-0 md:w-75 h-40'>
        <p className='uppercase font-fancy text-ink-muted text-xs'>
          Get in touch
        </p>
        <button
          className='text-sky-deep flex items-center gap-2 font-semibold cursor-pointer'
          onClick={copyEmail}
        >
          {copied ? <FiCheck /> : <FiMail />}
          {copied ? 'Copied!' : 'Copy email to clipboard'}
        </button>
        <span role='status' className='sr-only'>
          {copied ? 'Email copied to clipboard' : ''}
        </span>
        <a
          href='https://github.com/jordanfulawka'
          target='_blank'
          className='text-sky-deep flex items-center gap-2 font-semibold cursor-pointer'
        >
          <FiGithub /> GitHub
        </a>
        <a
          href='https://www.linkedin.com/in/jordanfulawka/'
          target='_blank'
          className='text-sky-deep flex items-center gap-2 font-semibold cursor-pointer'
        >
          <FiLinkedin /> LinkedIn
        </a>
      </div>
    </div>
  );
}

export default About;
