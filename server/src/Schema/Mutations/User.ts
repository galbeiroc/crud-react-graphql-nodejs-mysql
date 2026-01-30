import { GraphQLID, GraphQLString } from "graphql";

import { UserType } from "../TypeDefs/User";
import { MessageType } from "../TypeDefs/Message";
import { Users } from "../../Entities/Users";
import { IUser } from "../Queries/User";

type TUser = Pick<IUser, "name" | "username" | "password">;
type TUserPassword = "username" | "oldPassword" | "newPassword";
type TNewPassword = Record<TUserPassword, string>;

export const CREATE_USER = {
  type: UserType,
  args: {
    name: { type: GraphQLString },
    username: { type: GraphQLString },
    password: { type: GraphQLString },
  },
  async resolve(parent: any, args: TUser) {
    const { name, username, password } = args;
    await Users.insert({ name, username, password });
    return args;
  },
};

export const UPDATE_PASSWORD = {
  type: MessageType,
  args: {
    username: { type: GraphQLString },
    oldPassword: { type: GraphQLString },
    newPassword: { type: GraphQLString },
  },
  async resolve(parent: any, args: TNewPassword) {
    const { username, oldPassword, newPassword } = args;
    const user = await Users.findOne({ where: { username } });
    if (!user) {
      throw new Error("User not found");
    }

    const userPassword = user.password;

    if (userPassword === oldPassword) {
      await Users.update({ username }, { password: newPassword });

      return { success: true, message: "Password Updated" };
    } else {
      throw new Error("Password does not match");
    }
  },
};

export const DELETE_USER = {
  type: MessageType,
  args: { id: { type: GraphQLID } },
  async resolve(parent: any, args: Pick<IUser, "id">) {
    const id = args.id;
    await Users.delete(id);

    return { success: true, message: "User Deleted" };
  },
};

/**
CREATE
mutation {
  createUser(name: "Albeiro", username: "galbeiroc", password: "123") {
    name
    username
    password
  }
}
 */

/**
UPDATE
mutation {
  updatePassword(username: "galbeiroc", oldPassword: "paswword", newPassword: "abc") {
    success
    message
  }
}
 */

/**
DELETE
mutation {
  deleteUser(id: "2") {
    success
    message
  }
}
 */
