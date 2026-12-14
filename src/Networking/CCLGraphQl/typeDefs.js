export const typeDefs = `#graphql

  type Continent {
    name: String!
  }

  type Country {
    name: String!
  }

  type Language {
    name: String!
  }

  type Query {
    continents: [Continent]
    countries: [Country]
    languages: [Language]
  }

`;
