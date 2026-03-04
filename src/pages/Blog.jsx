import React from 'react';
import { useAppData } from '../components/DataStore';

function Blog() {
  const { appData } = useAppData();

  return (
    <div className="py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gradient mb-4">Blog</h1>
        <p className="text-lg text-text-muted">Latest articles and insights from our team</p>
      </div>

      <div className="space-y-6">
        {appData.blogPosts.map(post => (
          <article key={post.id} className="bg-card-bg rounded-lg p-6 border border-border hover:border-primary transition-colors cursor-pointer">
            <div className="flex items-start justify-between mb-2">
              <h2 className="text-2xl font-bold text-primary">{post.title}</h2>
              <span className="text-sm text-text-muted">{new Date(post.date).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2 mb-4 text-text-muted">
              <span className="text-sm">By {post.author}</span>
            </div>
            <p className="text-text-muted mb-4">{post.excerpt}</p>
            <button className="text-primary hover:text-primary-hover transition-colors font-medium">
              Read More →
            </button>
          </article>
        ))}
      </div>

      <div className="mt-12 p-8 bg-card-bg rounded-lg border border-border">
        <h2 className="text-2xl font-bold mb-4">Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {['Web Development', 'Design', 'Performance', 'JavaScript', 'React', 'CSS', 'Tutorials', 'Tips'].map(category => (
            <button key={category} className="px-4 py-2 bg-bg rounded-lg border border-border hover:border-primary transition-colors text-text-muted hover:text-primary">
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Blog;
