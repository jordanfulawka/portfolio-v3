import { useParams } from 'react-router';
import { posts } from '../lib/posts';

function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <p>Post not found</p>;

  return (
    <div>
      <h1 className='font-heading'>{post.title}</h1>
      <div>
        <post.Component />
      </div>
    </div>
  );
}

export default BlogPost;
