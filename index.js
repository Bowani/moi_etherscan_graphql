const { ApolloServer, gql } = require("apollo-server");
const EtherDataSource = require("./datasource/ethDatasource");

require("dotenv").config();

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

const resolvers = {
  Query: {
    etherBalanceByAddress: (root, _args, { dataSources }) =>
      dataSources.ethDataSource.etherBalanceByAddress(),

    totalSupplyOfEther: (root, _args, { dataSources }) =>
      dataSources.ethDataSource.totalSupplyOfEther(),

    latestEthereumPrice: (root, _args, { dataSources }) =>
      dataSources.ethDataSource.getLatestEthereumPrice(),

    blockConfirmationTime: (root, _args, { dataSources }) =>
      dataSources.ethDataSource.getBlockConfirmationTime(),
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
  dataSources: () => ({
    ethDataSource: new EtherDataSource(),
  }),
});

server.timeout = 0;
server.listen("9000").then(({ url }) => {
  console.log(`🚀 Server ready at ${url}`);
});