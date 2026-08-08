import blogs from "../data/blogsData";
import BlogCard from "../components/BlogCard";

function CyberSecurity() {

  const cyberBlogs = blogs.filter(
    (blog) => blog.domain === "Cyber Security"
  );

  return (
    <div className="blogs-container">
      {cyberBlogs.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
        />
      ))}
    </div>
  );
}

export default CyberSecurity;