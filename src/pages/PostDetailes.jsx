import { useParams } from "react-router-dom";
import { useFetch } from "./fetchHook";

const PostDetailes = () => {
  const { id } = useParams();
  const {
    isLoading,
    errorMessage,
    data: post,
  } = useFetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {});

  return (
    <div>
      {isLoading && <h3>Loading...</h3>}
      {errorMessage && <h3>{errorMessage}</h3>}
      <h2>Your Targeted Post</h2>
      <p> post id {id}</p>
      <p>title- {post?.title}</p>
    </div>
  );
};
export default PostDetailes;
