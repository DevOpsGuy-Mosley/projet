import { PermissionType } from "&app/@shares/models/permission";
import { Permission } from "./permision";
import { PermissionBase } from "./permission-base";

export class UnknownPermission extends PermissionBase {
  constructor() {
    super();
    this.permissions = [
      new Permission([
        PermissionType.CREATE,
        PermissionType.READ,
        PermissionType.UPDATE,
        PermissionType.ORDER,
      ]),
      new Permission([
        PermissionType.CREATE,
        PermissionType.READ,
        PermissionType.UPDATE,
        PermissionType.ORDER,
      ]),
      new Permission([
        PermissionType.CREATE,
        PermissionType.READ,
        PermissionType.UPDATE,
        PermissionType.ORDER,
      ]),
    ];
  }
}
