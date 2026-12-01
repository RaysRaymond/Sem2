import { useParams } from "react-router";

const Comments = () => {
  const { id } = useParams();
  return (
    <div>
      <h2>Comments for Blog Post ID: {id}</h2>
      <h2>Comments 1 for post id: {id}</h2>
      <h2>Comments 2 for post id: {id}</h2>
    </div>
  );
};

export default Comments;