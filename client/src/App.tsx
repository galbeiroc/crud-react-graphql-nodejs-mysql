import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";

import CreateUserForm from "./components/CreateUserForm";
import ListOfUsers from "./components/ListOfUser";
import UpdatePassword from "./components/UpdatePassword";

import "./app.css";

function App() {
  const client = new ApolloClient({
    link: new HttpLink({ uri: "http://localhost:4000/graphql" }),
    cache: new InMemoryCache(),
  });

  return (
    <ApolloProvider client={client}>
      <div className="container">
        <h1>Users</h1>
        <CreateUserForm />
        <ListOfUsers />
        <UpdatePassword />
      </div>
    </ApolloProvider>
  );
}

export default App;
