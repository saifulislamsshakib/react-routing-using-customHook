import { useFetch } from "./fetchHook";
import { useParams } from "react-router-dom";
const UserDetailes = () => {
  const { id } = useParams();
  const {
    isLoading,
    errorMessage,
    data: users,
  } = useFetch(`https://jsonplaceholder.typicode.com/users/${id}`, {});

  return (
    <div>
      {isLoading && <h3>Loading...</h3>}
      {errorMessage && <h3>{errorMessage}</h3>}
      <h2>User Detailes</h2>
      <p> user id {id}</p>
      <p>User name is - {users?.name}</p>
    </div>
  );
};
export default UserDetailes;
