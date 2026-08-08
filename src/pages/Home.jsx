import blogs from "../data/blogsData";
import BlogCard from "../components/BlogCard";

function Home() {
  return (
    <div className="blogs-container">
      {blogs.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
        />
      ))}
    </div>
  );
}

export default Home;