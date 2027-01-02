import { NavLink, useParams } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { posts } from '../lib/posts';
import { formatDate } from '../lib/formatDate';

function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <p>Post not found</p>;

  return (
    <div className='p-5 mt-10 max-w-2xl mx-auto'>
      <NavLink
        to='/blog'
        className='group inline-flex items-center gap-2 text-sky-deep font-main font-medium rounded-sm hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring'
      >
        <ArrowLeft
          size={18}
          className='transition-transform group-hover:-translate-x-1'
        />
        All posts
      </NavLink>

      <article className='mt-8'>
        <header className='flex flex-col gap-3'>
          <time
            dateTime={post.date}
            className='font-fancy text-ink-muted uppercase text-sm tracking-wider'
          >
            {formatDate(post.date)}
          </time>
          <h1 className='font-heading font-bold text-4xl text-ink'>
            {post.title}
          </h1>
          <p className='text-ink-muted text-lg font-main'>{post.summary}</p>
        </header>

        <hr className='my-8 border-line' />

        <div className='prose max-w-none prose-headings:font-heading prose-headings:text-ink prose-p:text-ink prose-li:text-ink prose-a:text-sky-deep prose-strong:text-ink prose-code:text-ink prose-code:font-fancy'>
          <post.Component />
        </div>
      </article>
    </div>
  );
}

export default BlogPost;
