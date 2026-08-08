import blogs from "../data/blogsData";
import BlogCard from "../components/BlogCard";

function FullStack() {

  const fullStackBlogs = blogs.filter(
    (blog) => blog.domain === "Full Stack Development"
  );

  return (
    <div className="blogs-container">
      {fullStackBlogs.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
        />
      ))}
    </div>
  );
}

export default FullStack;