import blogs from "../data/blogsData";
import BlogCard from "../components/BlogCard";

function DataScience() {

  const dataScienceBlogs = blogs.filter(
    (blog) => blog.domain === "Data Science"
  );

  return (
    <div className="blogs-container">
      {dataScienceBlogs.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
        />
      ))}
    </div>
  );
}

export default DataScience;