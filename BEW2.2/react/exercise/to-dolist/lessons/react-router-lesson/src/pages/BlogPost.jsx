import { useNavigate } from "react-router"; // Matches your App.jsx import

// 1. The component MUST be defined as a function: () => { ... }
const BlogPost = () => {
  
  const navigate = useNavigate();

  return (
    <div className="container mt-4">
      <h1>Blog Post Details</h1>
      <p>This is the details page for a specific blog post.</p>

      <button className="btn btn-secondary" onClick={() => navigate("/blog")}>
        Go Back to Blog
      </button>
    </div>
  );
};

export default BlogPost;
