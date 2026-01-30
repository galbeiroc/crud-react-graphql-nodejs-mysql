import { useQuery } from "@apollo/client/react";
import { GET_ALL_USERS } from "../graphql/Queries";

type User = {
  getAllUsers: {
    id: string;
    name: string;
    username: string;
  }[];
};

function ListOfUsers() {
  const { data, loading, error } = useQuery<User>(GET_ALL_USERS);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <ul>
      {data?.getAllUsers.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default ListOfUsers;
