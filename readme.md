# GraphQL

GraphQL is a query language for your API, and a server-side runtime for executing queries using a type system you define for your data.
*GraphQL supports three main operation types—queries, mutations, and subscriptions.*

* *query* – a read-only fetch.
* *mutation* – a write followed by a fetch.
* *subscription* – a long-lived request that fetches data in response to a sequence of events over time.

## Schemas and Types

The GraphQL type system describes what data can be queried from the API. The collection of those capabilities is referred to as the service’s schema and clients can use that schema to send queries to the API that return predictable results.

### Type System

Every GraphQL service defines a set of types that completely describe the set of possible data we can query on that service.

### Object types and fields

GraphQL Objects represent a list of named fields, each of which yields a value of a specific type. Object values should be serialized as ordered maps, where the selected field names (or aliases) are the keys and the result of evaluating the field is the value, ordered by the order in which they appear in the selection set.

```graphql
type Character {
  name: String!
  appearsIn: [Episode!]!
}
```

* `Character` is a GraphQL Object type, meaning it’s a type with some fields. Most of the types in your schema will be Object types.
* `name` and appearsIn are fields on the Character type. That means that name and appearsIn are the only fields that can appear in any part of a GraphQL query that operates on the Character type.
* `String` is one of the built-in Scalar types. These are types that resolve to a single scalar value and can’t have sub-selections in the query. We’ll go over Scalar types more later.
* `String!` means that the field is a Non-Null type, meaning the GraphQL service promises to give you a value whenever you query this field. In SDL, we represent those with an exclamation mark.
* `[Episode!]!` represents a List type of Episode objects. When a List is Non-Null, you can always expect an array (with zero or more items) when you query the appearsIn field. In this case, since `Episode!` is also Non-Null within the list, you can always expect every item in the array to be an `Episode` object.

### Arguments

Object fields are conceptually functions which yield values. Occasionally object fields can accept arguments to further specify the return value. Object field arguments are defined as a list of all possible argument names and their expected input types. Every field on a GraphQL Object type can have zero or more *arguments*. For example.

```graphql
type Starship {
  id: ID!
  name: String!
  length(unit: LengthUnit = METER): Float
}
```

### Scalar types

Scalar types represent primitive leaf values in a GraphQL type system.

* `Int`: A signed 32‐bit integer.
* `Float`: A 64‐bit floating-point value.
* `String`: A UTF‐8 character sequence.
* `Boolean`: true or false.
* `ID`: A unique identifier

### Enum types

GraphQL Enum types, like Scalar types, also represent leaf values in a GraphQL type system. However Enum types describe the set of possible values.

```graphql
enum Episode {
  NEWHOPE
  EMPIRE
  JEDI
}
```

### Interface types

GraphQL interfaces represent a list of named fields and their arguments. GraphQL objects and interfaces can then implement these interfaces which requires the implementing type to define all fields defined by those interfaces.

Fields on a GraphQL interface have the same rules as fields on a GraphQL object. For example, you could have a `Character` Interface type that represents any character in the Star Wars trilogy:

```graphql
interface Character {
  id: ID!
  name: String!
  friends: [Character]
  appearsIn: [Episode]!
}
```

This means that any type that implements `Character` needs to have these exact fields as well as the same arguments and return types. For example, here are some types that might implement `Character`.

```graphql
type Human implements Character {
  id: ID!
  name: String!
  friends: [Character]
  appearsIn: [Episode]!
  starships: [Starship]
  totalCredits: Int
}
```

### Schema

 GraphQL service’s collective type system capabilities are referred to as that service’s “schema”. A schema is defined in terms of the types and directives it supports as well as the root operation type for each kind of operation: query, mutation, and subscription; this determines the place in the type system where those operations begin.

## Queries

GraphQL queries can traverse related objects and their fields, letting clients fetch lots of related data in one request, instead of making several roundtrips as one would need in a classic REST architecture.

```graphql
type Query {
  hero: Character
}
```

### Fields

A selection set is primarily composed of fields. A field describes one discrete piece of information available to request within a selection set.

## Mutations

A mutation is an operation used to modify server-side data, such as creating, updating, or deleting records. It is the counterpart to a GraphQL query, which is used only for fetching data.

```graphql
enum Episode {
  NEWHOPE
  EMPIRE
  JEDI
}

input ReviewInput {
  stars: Int!
  commentary: String
}

type Mutation {
  createReview(episode: Episode, review: ReviewInput!): Review
}
```

**Operation**

```graphql
mutation CreateReviewForEpisode($ep: Episode!, $review: ReviewInput!) {
  createReview(episode: $ep, review: $review) {
    stars
    commentary
  }
}
```

*Query and mutation operations are stateless, allowing scaling via cloning of GraphQL service instances. Subscriptions, by contrast, are stateful and require maintaining the GraphQL document*
