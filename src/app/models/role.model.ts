export interface Role {
  id: string;
  name: string;
  permissions: Permission[];
}

export interface Permission {
  permissionId: string;
  scope: string;
}
