import { GraphQLID, GraphQLString } from "graphql";

import { UserType } from "../TypeDefs/User";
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
  type: UserType,
  args: {
    username: { type: GraphQLString },
    oldPassword: { type: GraphQLString },
    newPassword: { type: GraphQLString },
  },
  async resolve(parent: any, args: TNewPassword) {
    const { username, oldPassword, newPassword } = args;
    const user = await Users.findOne({ where: { username } });
    const userPassword = user?.password;

    if (userPassword === oldPassword) {
      return await Users.update({ username }, { password: newPassword });
    } else {
      throw new Error("Password Incorrect");
    }
  },
};

export const DELETE_USER = {
  type: UserType,
  args: { id: { type: GraphQLID } },
  async resolve(parent: any, args: Pick<IUser, "id">) {
    const id = args.id;
    await Users.delete(id);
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
    id
  }
}
 */

/**
DELETE
mutation {
  deleteUser(id: "2") {
    id
  }
}
 */
