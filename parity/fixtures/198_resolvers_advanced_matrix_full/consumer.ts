import { Role, TicketStatus, type Resolvers } from "./resolvers";

export const resolvers: Resolvers = {
  Query: {
    user: (_parent, args, ctx) => {
      if (!ctx.requestId) return null;
      return { id: args.id, email: "a@example.com", role: Role.Admin };
    }
  },
  Mutation: {
    updateTicketStatus: (_parent, args) => ({
      id: args.id,
      title: "Updated",
      status: args.status ?? TicketStatus.Open,
      assigneeId: null
    })
  },
  User: {
    tickets: () => []
  },
  Ticket: {
    assignee: () => null
  },
  Node: {
    __resolveType: (obj) => ("email" in obj ? "User" : "Ticket")
  },
  SearchResult: {
    __resolveType: (obj) => ("email" in obj ? "User" : "Ticket")
  }
};
