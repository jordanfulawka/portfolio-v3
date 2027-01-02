import { NavLink } from 'react-router';
import { useRefs } from '../contexts/RefProvider';

function Hero() {
  const { projects: projectsRef } = useRefs();

  return (
    <div className='p-5 max-w-300 mt-10 md:mt-0 mx-auto flex-wrap md:flex md:gap-5 md:items-center'>
      <div className='flex flex-col gap-3 md:flex-3'>
        <h5 className='font-fancy uppercase text-xs font-light tracking-wider'>
          Software Developer · London, Ontario
        </h5>
        <h1 className='font-heading font-bold text-4xl'>Jordan Fulawka</h1>
        <p className='text-ink-muted text-lg'>
          I'm a curious developer that learns best by building. I'm currently
          writing software at Aurelis, a custom-software shop in Toronto, and
          spend most the rest of my time learning things I'm curious about. I
          like video games, music, skiing, and reading. This is where I keep my
          work and write about what I'm figuring out.
        </p>
        <div className='flex justify-start gap-5'>
          <button
            className='bg-sky text-on-sky py-3 px-5 rounded-lg font-main font-semibold text-sm cursor-pointer'
            onClick={() => {
              projectsRef.current?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            See my projects
          </button>
          <NavLink
            className='bg-surface-raised border border-line py-3 px-5 rounded-lg font-main font-semibold text-sm'
            to='/blog'
          >
            Read the blog
          </NavLink>
        </div>
      </div>
      <div className='bg-sky text-on-sky p-6 rounded-xl mt-5 md:min-w-80 md:flex-1'>
        <img
          src='wolf.jpg'
          className='rounded-full w-35 h-35 object-cover border-5 border-focus-ring'
        />
        <p className='font-fancy text-sm mt-5 mb-2 uppercase'>Currently</p>
        <ul className='font-main flex flex-col gap-1.5'>
          <li>Software developer at Aurelis</li>
          <li>Building a distributed job scheduler in Java</li>
          <li>Reading Designing Data Intensive Applications</li>
        </ul>
      </div>
    </div>
  );
}

export default Hero;
