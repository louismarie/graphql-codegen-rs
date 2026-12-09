export interface AppContext {
  requestId: string;
  currentUserId: string | null;
  db: {
    findProject(id: string): Promise<{ id: string; name: string; archived: boolean } | null>;
  };
}
