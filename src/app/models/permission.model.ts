import { PermissionAction } from "../types/permission-action.type";

export interface Permission {
  id: string;
  resource: string;
  action: PermissionAction;
}
