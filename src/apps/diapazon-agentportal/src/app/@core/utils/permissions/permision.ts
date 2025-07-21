import { PermissionType } from "&app/@shares/models/permission";

export class Permission {
  public permissions: PermissionType[];

  constructor(permissions: PermissionType[]) {
    this.permissions = permissions;
  }
}
