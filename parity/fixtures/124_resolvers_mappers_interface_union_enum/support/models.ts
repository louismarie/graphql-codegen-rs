export interface NodeRecord { id: string; kind: string; }
export type SearchRecord = UserRecord | { id: string; title: string };
export interface UserRecord { id: string; name: string; roleCode: RoleCode; }
export type RoleCode = "A" | "M" | "G";
