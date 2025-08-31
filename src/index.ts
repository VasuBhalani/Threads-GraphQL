import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
// import bodyParser from "body-parser";

const app = express();
const PORT = 5000;

const server = new ApolloServer({
  typeDefs: `
    type Query {
      hello: String
      say(name: String!): String
    }
  `,
  resolvers: {
    Query: {
      hello: () => "Hello from Apollo Server 🚀",
      say(parent, {name}: {name: string}) {
        return `Hello, ${name}!`;
      }
    },
  },
});

// Start the Apollo Server
await server.start();

app.get('/', (req, res) => {
    res.send('Welcome to the GraphQL server. Access the GraphQL endpoint at /graphql');
});

// Apply middleware correctly
app.use(
  "/graphql",
  express.json(),
  expressMiddleware(server)
);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/graphql`);
});
