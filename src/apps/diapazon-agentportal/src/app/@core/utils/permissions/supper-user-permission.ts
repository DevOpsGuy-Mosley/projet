import { PermissionType } from "&app/@shares/models/permission";
import { Permission } from "./permision";
import { PermissionBase } from "./permission-base";

export class SuperuserPermission extends PermissionBase {
  constructor() {
    super();
    this.permissions = [
      new Permission([
        PermissionType.CREATE,
        PermissionType.READ,
        PermissionType.UPDATE,
        PermissionType.DELETE,
        PermissionType.OTHER,
        PermissionType.ORDER,
      ]),
      new Permission([
        PermissionType.CREATE,
        PermissionType.READ,
        PermissionType.UPDATE,
        PermissionType.DELETE,
        PermissionType.OTHER,
        PermissionType.ORDER,
      ]),
      new Permission([
        PermissionType.CREATE,
        PermissionType.READ,
        PermissionType.UPDATE,
        PermissionType.DELETE,
        PermissionType.OTHER,
        PermissionType.ORDER,
      ]),
    ];
  }
}
