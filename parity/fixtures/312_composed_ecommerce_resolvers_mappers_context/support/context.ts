export interface CommerceContext { requestId: string; }
export interface InventoryWriteContext extends CommerceContext { warehouseToken: string; }
