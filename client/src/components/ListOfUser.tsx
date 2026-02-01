import { useQuery, useMutation } from "@apollo/client/react";
import { GET_ALL_USERS } from "../graphql/Queries";
import { DELETE_USER } from "../graphql/Mutations";

type User = {
  getAllUsers: {
    id: string;
    name: string;
    username: string;
  }[];
};

function ListOfUsers() {
  const { data, loading, error } = useQuery<User>(GET_ALL_USERS);
  const [deleteUser] = useMutation(DELETE_USER);

  const deleteUserById = (id: string) => {
    deleteUser({
      variables: {
        id,
      },
    });
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div className="content-list">
      <h2>List of Users</h2>
      <ul className="list-user">
        {data?.getAllUsers.map((user) => (
          <li key={user.id} className="list-item-user">
            <span>
              {user.name} / {user.username}
            </span>
            <button onClick={() => deleteUserById(user.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListOfUsers;
