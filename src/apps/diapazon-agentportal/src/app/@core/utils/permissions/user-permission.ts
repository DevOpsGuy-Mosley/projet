import { PermissionType } from "&app/@shares/models/permission";
import { Permission } from "./permision";
import { PermissionBase } from "./permission-base";

export class UserPermission extends PermissionBase {
  constructor() {
    super();
    this.permissions = [
      new Permission([PermissionType.READ, PermissionType.ORDER]),
      new Permission([PermissionType.READ, PermissionType.ORDER]),
      new Permission([PermissionType.READ, PermissionType.ORDER]),
    ];
  }
}
