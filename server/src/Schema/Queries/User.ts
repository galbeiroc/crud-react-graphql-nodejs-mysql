import { GraphQLList } from "graphql";
import { UserType } from "../TypeDefs/User";
import { Users } from "../../Entities/Users";

export interface IUser {
  id: number;
  name: string;
  username: string;
  password: string;
}

export const GELL_ALL_USERS = {
  type: new GraphQLList(UserType),
  resolve(): Promise<IUser[]> {
    return Users.find();
  },
};

/**
query {
  getAllUsers {
    id
    name
    username
  }
}
 */
