import { useRefs } from '../contexts/RefProvider';
import { projects } from '../lib/projects';
import ProjectCard from '../components/ProjectCard';

function Projects() {
  const { projects: projectsRef } = useRefs();
  return (
    <div className='p-5 max-w-300 mx-auto' ref={projectsRef}>
      <div className='flex items-center justify-between mb-3'>
        <h2 className='font-heading font-bold text-2xl'>What I've built</h2>
        <a
          href='https://github.com/jordanfulawka'
          className='text-sky-deep font-medium text-sm underline'
        >
          All projects on Github
        </a>
      </div>
      <div className='gap-5 flex flex-col items-center md:grid md:grid-cols-2 md:justify-items-center md:items-stretch'>
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </div>
  );
}

export default Projects;
