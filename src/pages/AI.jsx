import blogs from "../data/blogsData";
import BlogCard from "../components/BlogCard";

function AI() {

  const aiBlogs = blogs.filter(
    (blog) => blog.domain === "Artificial Intelligence"
  );

  return (
    <div className="blogs-container">
      {aiBlogs.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
        />
      ))}
    </div>
  );
}

export default AI;