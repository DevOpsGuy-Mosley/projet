import { PermissionType } from "&app/@shares/models/permission";
import { Permission } from "./permision";
import { PermissionBase } from "./permission-base";

export class AdminPermission extends PermissionBase {
  constructor() {
    super();
    this.permissions = [
      new Permission([
        PermissionType.CREATE,
        PermissionType.READ,
        PermissionType.UPDATE,
        PermissionType.DELETE,
        PermissionType.OTHER,
      ]),
      new Permission([
        PermissionType.CREATE,
        PermissionType.READ,
        PermissionType.UPDATE,
        PermissionType.DELETE,
        PermissionType.OTHER,
      ]),
      new Permission([
        PermissionType.CREATE,
        PermissionType.READ,
        PermissionType.UPDATE,
        PermissionType.DELETE,
        PermissionType.OTHER,
      ]),
    ];
  }
}
