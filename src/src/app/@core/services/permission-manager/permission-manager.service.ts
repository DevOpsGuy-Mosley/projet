import { PermissionBase } from "&app/@core/utils/permissions/permission-base";
import { PermissionsFactory } from "&app/@core/utils/permissions/permissions-factory";
// import { PermissionType } from "&app/@shares/models/permission";
import { Role } from "&app/@shares/models/role";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class PermissionManagerService {
  private permissions: PermissionBase;
  constructor() {
    this.permissions = PermissionsFactory.getInstance();
  }

  // demand a permission manager instance.
  authAs(role: Role) {
    localStorage.setItem("Role", role === null ? Role.UNKNOWN : role);
    this.permissions = PermissionsFactory.getInstance();
  }

  getRole() {
    return localStorage.getItem("Role");
  }
}
