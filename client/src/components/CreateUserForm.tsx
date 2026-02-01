import type { ChangeEvent } from "react";
import { useMutation } from "@apollo/client/react";

import { CREATE_USER } from "../graphql/Mutations";

function CreateUserForm() {
  const [createUser, { error }] = useMutation(CREATE_USER);

  const handleSubmit = (event: ChangeEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    const formValues = Object.fromEntries(formData.entries());
    const { name, username, password } = formValues;

    createUser({
      variables: {
        name,
        username,
        password,
      },
    });
    event.target.reset();
  };

  if (error) {
    return <h1>Error creating user</h1>;
  }

  return (
    <div >
      <h2>Create User</h2>
      <form onSubmit={handleSubmit} className="create-user-form">
        <div className="form-input">
          <label>Name:</label>
          <input type="text" name="name" placeholder="name" />
        </div>

        <div className="form-input">
          <label>Username:</label>
          <input type="text" name="username" placeholder="username" />
        </div>

        <div className="form-input">
          <label>Password:</label>
          <input type="password" name="password" placeholder="password" />
        </div>

        <button type="submit">Create User</button>
      </form>
    </div>
  );
}

export default CreateUserForm;
