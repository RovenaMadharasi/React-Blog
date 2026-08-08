import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import blogs from "../data/blogsData";

function BlogDetails() {

    const { id } = useParams();

    const blog = blogs.find(
        (blog) => blog.id === Number(id)
    );

    if (!blog) {
        return (
            <div>
                <h2>Blog Not Found</h2>

                <Link to="/">
                    Go Back
                </Link>
            </div>
        );
    }

    return (

        <div className="blog-details">

            <h1>{blog.title}</h1>

            <h3>{blog.domain}</h3>

            <div className="details-container">

                <div className="details-image">

                    {
                        blog.img ? (
                            <img
                                src={blog.img}
                                alt={blog.title}
                            />
                        ) : (
                            <div className="image-placeholder">
                                No Image
                            </div>
                        )
                    }

                </div>

                <div className="details-content">

                    <p>{blog.content}</p>

                </div>

            </div>

            <Link to="/">
                <button>Back to Home</button>
            </Link>

        </div>

    );
}

export default BlogDetails;