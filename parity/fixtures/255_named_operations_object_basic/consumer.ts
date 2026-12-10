import { namedOperations } from './named-operations';

const q1: string = namedOperations.Query.GetUser;
const q2: string = namedOperations.Query.ListUsers;
const m1: string = namedOperations.Mutation.RenameUser;
const s1: string = namedOperations.Subscription.OnUserUpdated;
const f1: string = namedOperations.Fragment.UserBrief;

export const all = [q1, q2, m1, s1, f1] as const;
