import { Role } from "&app/@shares/models/role";
import { AdminPermission } from "./admin-permisssion";
import { PermissionBase } from "./permission-base";
import { SuperuserPermission } from "./supper-user-permission";
import { UnknownPermission } from "./unknown-permission";
import { UserPermission } from "./user-permission";

export class PermissionsFactory {
  public static instance: PermissionBase;
  private constructor() {}

  public static getInstance() {
    if (this.instance) {
      return this.instance;
    } else {
      const role = localStorage.getItem("role");
      switch (role) {
        case Role.SUPERUSER:
          this.instance = new SuperuserPermission();
          return this.instance;
          break;
        case Role.MANDATAIRE:
          this.instance = new AdminPermission();
          return this.instance;
          break;
        case Role.USER:
          this.instance = new UserPermission();
          return this.instance;
          break;
        case Role.UNKNOWN:
          this.instance = new UnknownPermission();
          return this.instance;
          break;
        default:
          this.instance = new UnknownPermission();
          return this.instance;
          break;
      }
    }
  }
}
