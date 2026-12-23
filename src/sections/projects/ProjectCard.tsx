import { SquareArrowUpRightExit } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import type { Project } from '../../lib/types';
import Tag from '../ui/Tag';

const linkClass =
  'group/link flex items-center gap-1 text-sky-deep font-medium rounded-sm hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring';

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className='group bg-surface-raised p-5 flex flex-col gap-3 border border-line rounded-xl shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-sky hover:shadow-md flex-0 md:max-w-150'>
      <p className='font-fancy uppercase tracking-wider text-xs text-ink-muted'>
        {project.header}
      </p>
      <h1 className='font-heading text-lg font-semibold transition-colors group-hover:text-sky-deep'>
        {project.name}
      </h1>
      <p className='text-ink-muted flex-1'>{project.description}</p>
      <div className='flex flex-wrap gap-3'>
        {project.tags.map((tag) => (
          <Tag key={tag} name={tag} />
        ))}
      </div>
      <div className='h-0 border-b border-line' />
      <div className='flex gap-5'>
        <a
          href={project.repoLink}
          target='_blank'
          rel='noreferrer'
          className={linkClass}
        >
          <FiGithub
            size={20}
            className='transition-transform group-hover/link:-rotate-8'
          />
          Code
        </a>
        {project.liveLink && (
          <a
            href={project.liveLink}
            target='_blank'
            rel='noreferrer'
            className={linkClass}
          >
            <SquareArrowUpRightExit
              size={20}
              className='transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5'
            />
            Live demo
          </a>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;
