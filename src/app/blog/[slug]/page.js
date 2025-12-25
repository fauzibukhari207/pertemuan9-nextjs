import { posts } from '../../../data/posts';

export default async function BlogDetail({ params }) {

  const { slug } = await params;

  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div style={{ color: 'red', padding: '20px' }}>
        Artikel tidak ditemukan
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto text-white p-8 rounded shadow">
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>

      <p className="text-sm text-gray-500 mb-6">
        Ditulis oleh <strong>{post.author}</strong> • {post.date}
      </p>

      <div className="whitespace-pre-line text-white leading-relaxed">
        {post.content}
      </div>
    </article>
  );
}
