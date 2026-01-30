import { GraphQLList } from "graphql";
import { UserType } from "../TypeDefs/User";

export const GELL_ALL_USERS = {
  type: new GraphQLList(UserType),
  resolve() {
    return [];
  },
};
