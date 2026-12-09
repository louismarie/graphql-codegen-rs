export default interface DefaultUser {
  uid: string;
  fullName: string;
}
export interface DbRow<TId> {
  rowId: TId;
  heading: string;
  authorId: string;
}
export interface BaseNode {
  id: string;
}
export type SearchHit<TScore> = { score: TScore; id: string };
