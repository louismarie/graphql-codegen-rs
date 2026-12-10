export interface UserRecord {
  id: string;
  email: string;
  role: "ADMIN" | "MEMBER" | "GUEST";
}

export interface TicketRecord {
  id: string;
  title: string;
  status: "OPEN" | "IN_PROGRESS" | "CLOSED";
  assigneeId: string | null;
}
