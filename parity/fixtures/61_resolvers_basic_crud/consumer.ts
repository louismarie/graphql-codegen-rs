import { GraphQLScalarType, Kind } from 'graphql';
import type { Resolvers, DirectiveResolvers, Task } from './resolvers';

const tasksDb: Task[] = [
  { id: '1', title: 'Ship resolvers parity', completed: false, dueAt: '2026-12-09T00:00:00Z' },
];

export const dateTimeScalar = new GraphQLScalarType({
  name: 'DateTime',
  serialize: value => String(value),
  parseValue: value => String(value),
  parseLiteral: ast => (ast.kind === Kind.STRING ? ast.value : null),
});

export const resolvers: Resolvers = {
  DateTime: dateTimeScalar,
  Query: {
    task: (_parent, args) => {
      const id: string = args.id;
      return tasksDb.find(t => t.id === id) ?? null;
    },
    tasks: (_parent, args) => {
      const limit: number = args.limit;
      const filtered =
        args.completed == null
          ? tasksDb
          : tasksDb.filter(t => t.completed === args.completed);
      return filtered.slice(0, limit);
    },
    me: () => null,
  },
  Mutation: {
    createTask: (_parent, { input }) => {
      const created: Task = {
        id: String(tasksDb.length + 1),
        title: input.title,
        completed: false,
        dueAt: input.dueAt ?? null,
      };
      tasksDb.push(created);
      return created;
    },
    completeTask: (_parent, { id }) => {
      const found = tasksDb.find(t => t.id === id);
      if (!found) return null;
      return { ...found, completed: true };
    },
  },
  Account: {
    tasks: (parent, args) => {
      const limit: number = args.limit;
      const offset = args.offset ?? 0;
      return parent.tasks.slice(offset, offset + limit);
    },
  },
};

export const directiveResolvers: DirectiveResolvers = {
  auth: async (next, _parent, args) => {
    const _requiredRole = args.role;
    void _requiredRole;
    return next();
  },
};
