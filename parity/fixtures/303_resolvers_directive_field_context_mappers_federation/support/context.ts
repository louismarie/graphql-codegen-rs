export interface BaseContext {
  requestId: string;
}
export type AuthContext<T = BaseContext> = T & {
  userId: string;
};
export interface AdminContext extends BaseContext {
  userId: string;
  auditReason: string;
}
