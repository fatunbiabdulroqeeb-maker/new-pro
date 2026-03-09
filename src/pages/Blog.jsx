import React from 'react';
import { useAppData } from '../components/DataStore';

function Blog() {
  const { appData } = useAppData();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      {/* Header */}
      <div className="mb-10 md:mb-16 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4 tracking-tight">
          Blog
        </h1>
        <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto md:mx-0">
          Latest articles and insights from our team
        </p>
      </div>

      {/* Blog Posts - Stacked on mobile, better spacing on larger screens */}
      <div className="space-y-8 md:space-y-10">
        {appData.blogPosts.map((post) => (
          <article
            key={post.id}
            className="bg-card-bg border border-border hover:border-primary rounded-2xl p-6 md:p-8 transition-all duration-300 hover:shadow-xl group cursor-pointer"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
              <h2 className="text-2xl md:text-3xl font-bold text-primary leading-tight group-hover:text-primary/90 transition-colors">
                {post.title}
              </h2>
              <span className="text-sm text-text-muted whitespace-nowrap font-medium">
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>

            <div className="flex items-center gap-2 mb-5 text-text-muted text-sm">
              <span>By {post.author}</span>
            </div>

            <p className="text-text-muted leading-relaxed mb-6 text-base md:text-[17px] line-clamp-3">
              {post.excerpt}
            </p>

            <button className="inline-flex items-center gap-2 text-primary hover:text-primary-hover font-medium transition-colors group-hover:gap-3">
              Read More
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
          </article>
        ))}
      </div>

      {/* Categories Section - Fully Responsive */}
      <div className="mt-16 md:mt-20 p-6 md:p-10 bg-card-bg rounded-2xl border border-border">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-text">Categories</h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
          {['Web Development', 'Design', 'Performance', 'JavaScript', 'React', 'CSS', 'Tutorials', 'Tips'].map(
            (category) => (
              <button
                key={category}
                className="px-5 py-3.5 bg-bg border border-border hover:border-primary hover:text-primary rounded-xl text-sm md:text-base font-medium text-text-muted transition-all active:scale-95"
              >
                {category}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default Blog;