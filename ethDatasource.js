// ...existing code...
const { ApolloServer, gql } = require("apollo-server");
const EtherDataSource = require("./datasource/ethDatasource");

// Load environment variables from a .env file into process.env
require("dotenv").config();

// GraphQL schema: root queries and return types.
// This defines the shape of requests and the expected responses.
const typeDefs = gql`
  type Query {
    etherBalanceByAddress: ETH_RESULT
    totalSupplyOfEther: ETH_RESULT
    latestEthereumPrice: ETH_PRICE
    blockConfirmationTime: ETH_RESULT
  }

  type ETH_RESULT {
    status: String!
    message: String!
    result: String!
  }

  type ETH_PRICE {
    status: String!
    message: String!
    result: ETH_PRICE_RESULT!
  }

  type ETH_PRICE_RESULT {
    ethbtc: String!
    ethbtc_timestamp: String!
    ethusd: String!
    ethusd_timestamp: String!
  }
`;

// Resolvers map each Query field to a function that returns the data.
// Each resolver delegates to the EtherDataSource instance.
const resolvers = {
  Query: {
    // Fetch ETH balance for an address (address argument is not currently wired)
    etherBalanceByAddress: (root, _args, { dataSources }) =>
      dataSources.ethDataSource.etherBalanceByAddress(),

    // Fetch total supply of Ether
    totalSupplyOfEther: (root, _args, { dataSources }) =>
      dataSources.ethDataSource.totalSupplyOfEther(),

    // Fetch latest ETH price (returns ETH_PRICE shape)
    latestEthereumPrice: (root, _args, { dataSources }) =>
      dataSources.ethDataSource.getLatestEthereumPrice(),

    // Fetch estimated block confirmation time
    blockConfirmationTime: (root, _args, { dataSources }) =>
      dataSources.ethDataSource.getBlockConfirmationTime(),
  },
};

// Create ApolloServer with schema, resolvers, and a factory for data sources.
// The dataSources factory creates one EtherDataSource instance per request context.
const server = new ApolloServer({
  typeDefs,
  resolvers,
  dataSources: () => ({
    ethDataSource: new EtherDataSource(),
  }),
});

// Disable default server timeout (set to 0)
server.timeout = 0;

// Start listening on port 9000 and log the server URL when ready.
server.listen("9000").then(({ url }) => {
  console.log(`🚀 Server ready at ${url}`);
});