import { Link } from "react-router-dom";

function BlogCard({ blog }) {
  return (
    <Link to={`/blog/${blog.id}`} className="blog-link">
      <div className="blog-card">

        <div className="blog-image">
          {blog.img ? (
            <img src={blog.img} alt={blog.title} />
          ) : (
            <div className="image-placeholder">
              No Image
            </div>
          )}
        </div>

        <div className="blog-content">
          <h2>{blog.title}</h2>

          <h4>{blog.domain}</h4>

          <p>{blog.content}</p>
        </div>

      </div>
    </Link>
  );
}

export default BlogCard;