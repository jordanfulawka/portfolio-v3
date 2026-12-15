import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { useRefs } from '../contexts/RefProvider';

function About() {
  const { about } = useRefs();

  return (
    <div
      className='p-5 max-w-300 mx-auto md:flex md:items-center md:gap-10 mb-10'
      ref={about}
    >
      <div>
        <h2 className='font-heading font-bold text-2xl'>About</h2>
        <p className='text-ink-muted font-main mt-5'>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since 1966, when designers at Letraset and James Mosley, the librarian
          at St Bride Printing Library in London, took a 1914 Cicero translation
          and scrambled it to make dummy text for Letraset's Body Type sheets.
          It has survived not only many decades, but also the leap into
          electronic typesetting, remaining essentially unchanged. It was
          popularised thanks to these sheets and more recently with desktop
          publishing software like Aldus PageMaker and Microsoft Word including
          versions of Lorem Ipsum.
        </p>
      </div>
      <div className='bg-surface-sunk flex flex-col gap-3 p-5 rounded-2xl mt-5 shrink-0 md:w-75 h-40'>
        <p className='uppercase font-fancy text-ink-muted text-xs'>
          Get in touch
        </p>
        <div className='text-sky-deep flex items-center gap-2 font-semibold'>
          <FiMail /> Send me an email
        </div>
        <div className='text-sky-deep flex items-center gap-2 font-semibold'>
          <FiGithub /> GitHub
        </div>
        <div className='text-sky-deep flex items-center gap-2 font-semibold'>
          <FiLinkedin /> LinkedIn
        </div>
      </div>
    </div>
  );
}

export default About;
