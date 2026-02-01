import type { ChangeEvent } from "react";
import { useMutation } from "@apollo/client/react";

import { UPDATE_PASSWORD } from "../graphql/Mutations";

function UpdatePassword() {
  const [updatePassword, { error }] = useMutation(UPDATE_PASSWORD);

  const handleSubmit = (event: ChangeEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    const formValues = Object.fromEntries(formData.entries());
    const { username, oldPassword, newPassword } = formValues;

    updatePassword({
      variables: {
        username,
        oldPassword,
        newPassword,
      },
    });
    event.target.reset();
  };

  if (error) {
    return <h1>Error updating password</h1>;
  }

  return (
    <div>
      <h2>Update Password</h2>
      <form onSubmit={handleSubmit} className="create-user-form">
        <div className="form-input">
          <label>Username:</label>
          <input type="text" name="username" placeholder="username" />
        </div>
        <div className="form-input">
          <label>Old Password:</label>
          <input
            type="text"
            name="oldPassword"
            placeholder="Current Password"
          />
        </div>
        <div className="form-input">
          <label>New Password:</label>
          <input type="text" name="newPassword" placeholder="New Password" />
        </div>
        <button type="submit">Update Password</button>
      </form>
    </div>
  );
}

export default UpdatePassword;
