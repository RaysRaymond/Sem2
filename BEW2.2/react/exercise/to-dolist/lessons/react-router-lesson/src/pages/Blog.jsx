import { Link } from "react-router";
import posts from "../data/posts.js";

const Blog = () => (
  <section className="blog">
    <header className="page-head">
      <p className="overline">The archive · {posts.length} entries</p>
      <h1>Blog Page</h1>
      <p className="lede">
        Three short field notes on the routing that runs this very site. Every card
        below points at the same dynamic segment — <code>/blog/:id</code> — resolved
        by one component.
      </p>
    </header>
    <div className="post-list">
      {posts.map((post, index) => (
        <article
          className="post-card"
          key={post.id}
          data-accent={post.accent}
          style={{ "--stagger": `${index * 90}ms` }}
        >
          <span className="post-num" aria-hidden="true">
            {String(post.id).padStart(2, "0")}
          </span>
          <div className="post-card-main">
            <div className="post-card-meta">
              <span className="chip">{post.tag}</span>
              <span>{post.date}</span>
              <span aria-hidden="true">·</span>
              <span>{post.minutes} min read</span>
            </div>
            <h2>
              <Link to={`/blog/${post.id}`}>{post.title}</Link>
            </h2>
            <p className="post-card-sub">{post.subtitle}</p>
            <p className="post-card-excerpt">{post.excerpt}</p>
            <span className="read-link" aria-hidden="true">
              Read post <span className="read-arrow">→</span>
            </span>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Blog;