import {Link, Outlet, useNavigate, useParams } from "react-router";

let navigate = useNavigate()
const goBack = () => {
  navigate("/blog")
}
const BlogPost = () => {
  let { id } = useParams();
  return (
    <div>
      <h1>Blog Post ID: {id}</h1>
      <p>This is the content for blog post ID:{id}</p>
      <Link to ={`/blog/${id}/comments`}>View Comments</Link>
      <Outlet />
      <button onClick={goBack}>
        Back to Blog
      </button>
    </div>
  );
};

export default BlogPost;
