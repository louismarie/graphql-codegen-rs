export default interface AppCtx {
  requestId: string;
}
export type Wrapped<T> = { data: T; loadedAt: number };
