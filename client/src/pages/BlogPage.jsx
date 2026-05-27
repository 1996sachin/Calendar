import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import { ErrorBox, Loading } from '../components/State.jsx';
import { useApi } from '../hooks/useApi.js';
import { api } from '../services/api.js';

export default function BlogPage() {
  const { slug } = useParams();
  const { data, loading, error } = useApi(() => api.get(slug ? `/blog/${slug}` : '/blog').then((r) => r.data), [slug]);

  if (slug) {
    return (
      <>
        <Seo title={data?.metaTitle || data?.title || 'Blog'} description={data?.metaDescription || data?.excerpt} />
        {loading && <Loading label="Loading post" />}
        {error && <ErrorBox error={error} />}
        {data && (
          <article className="panel rounded-md p-5">
            <Link className="text-sm font-semibold text-brand-600" to="/blog">Back to blog</Link>
            <p className="mt-4 text-xs font-semibold uppercase text-accent-600">{data.category}</p>
            <h1 className="mt-2 text-3xl font-bold">{data.title}</h1>
            <p className="mt-3 max-w-3xl text-slate-500">{data.excerpt}</p>
            <div className="mt-6 max-w-none space-y-3 text-slate-700 dark:text-slate-200" dangerouslySetInnerHTML={{ __html: data.content }} />
          </article>
        )}
      </>
    );
  }

  return (
    <>
      <Seo title="Blog" description="Nepali calendar guides, panchang explainers and festival articles." />
      <h1 className="mb-5 text-2xl font-bold">Blog</h1>
      {loading && <Loading label="Loading blog" />}
      {error && <ErrorBox error={error} />}
      <div className="grid gap-4 md:grid-cols-2">
        {data?.map((post) => (
          <article key={post.id} className="panel rounded-md p-5">
            <p className="text-xs font-semibold uppercase text-accent-600">{post.category}</p>
            <h2 className="mt-2 text-lg font-bold">{post.title}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{post.excerpt}</p>
            <Link className="mt-4 inline-flex text-sm font-semibold text-brand-600" to={`/blog/${post.slug}`}>Read post</Link>
          </article>
        ))}
      </div>
    </>
  );
}
