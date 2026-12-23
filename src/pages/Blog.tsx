import { Link } from 'react-router';
import { posts } from '../lib/posts';

function Blog() {
  return (
    <div>
      <div className='p-5 max-w-300 mt-10 md:mt-0 mx-auto flex-wrap md:flex md:gap-5 md:items-center'>
        <div className='flex flex-col gap-3 md:flex-3'>
          <h5 className='font-fancy uppercase text-xs font-light tracking-wider'>
            Yap corner
          </h5>
          <h1 className='font-heading font-bold text-4xl'>Blog</h1>
          <p className='text-ink-muted text-lg'>
            Here is where I post my thoughts. This will be mostly about things
            that I'm learning or building, or just anything else that's on my
            mind.
          </p>
          {posts.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`}>
              <h2>{post.title}</h2>
              <p>{post.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Blog;
