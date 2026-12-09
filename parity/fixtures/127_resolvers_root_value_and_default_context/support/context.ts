export default interface BaseContext {
  traceId: string;
}
export interface AccountFieldCtx {
  traceId: string;
  tenantId: string;
}
export type WithAuthCtx<C> = C & { actorRole: string };
