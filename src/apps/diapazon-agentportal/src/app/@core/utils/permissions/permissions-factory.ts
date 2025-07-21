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
    }

    const role = localStorage.getItem("role");
    switch (role) {
      case Role.SUPERUSER:
        this.instance = new SuperuserPermission();
        break;
      case Role.MANDATAIRE:
        this.instance = new AdminPermission();
        break;
      case Role.REPRESENTATIVE_AGENT:
        this.instance = new AdminPermission();
        break;
      case Role.AZ_AGENT:
        this.instance = new AdminPermission();
        break;
      case Role.USER:
        this.instance = new UserPermission();
        break;
      case Role.UNKNOWN:
      default:
        this.instance = new UnknownPermission();
        break;
    }

    return this.instance;
  }
}
