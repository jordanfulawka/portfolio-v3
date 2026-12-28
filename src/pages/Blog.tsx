import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { posts } from '../lib/posts';
import { formatDate } from '../lib/formatDate';

function Blog() {
  return (
    <div className='p-5 max-w-300 mt-10 mx-auto'>
      <div className='flex flex-col gap-3'>
        <h5 className='font-fancy uppercase text-xs font-light tracking-wider'>
          Yap corner
        </h5>
        <h1 className='font-heading font-bold text-4xl'>Blog</h1>
        <p className='text-ink-muted text-lg'>
          Here is where I post my thoughts. This will be mostly about things
          that I'm learning or building, or just anything else that's on my
          mind. All words here are strictly my own.
        </p>
      </div>
      <div className='mt-10 flex flex-col gap-4'>
        {posts.map((post) => (
          <Link
            key={post.slug}
            to={`/blog/${post.slug}`}
            className='group flex items-center gap-5 bg-surface-raised p-5 border border-line rounded-xl shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-sky hover:shadow-md focus-visible:outline-2 focus-visible:outline-focus-ring'
          >
            <div className='flex flex-col gap-2 flex-1'>
              <time
                dateTime={post.date}
                className='font-fancy uppercase tracking-wider text-xs text-ink-muted'
              >
                {formatDate(post.date)}
              </time>
              <h2 className='font-heading font-semibold text-xl text-ink transition-colors group-hover:text-sky-deep'>
                {post.title}
              </h2>
              <p className='text-ink-muted font-main'>{post.summary}</p>
            </div>
            <ArrowRight
              size={20}
              className='shrink-0 text-ink-muted transition group-hover:translate-x-1 group-hover:text-sky-deep'
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Blog;
