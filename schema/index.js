import {
  GraphQLID,
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLString,
} from 'graphql';

// Implement the GraphQL schema, queries, mutations, and nested resolvers here.

const schema = new GraphQLSchema({
  query: new GraphQLObjectType({
    name: 'Query',
    fields: {
      _empty: {
        type: GraphQLString,
        resolve: () => null,
      },
      _emptyId: {
        type: GraphQLID,
        resolve: () => null,
      },
    },
  }),
  mutation: new GraphQLObjectType({
    name: 'Mutation',
    fields: {
      _empty: {
        type: GraphQLString,
        resolve: () => null,
      },
    },
  }),
});

export default schema;
