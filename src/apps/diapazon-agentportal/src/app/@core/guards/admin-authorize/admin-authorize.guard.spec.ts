import { TestBed } from "@angular/core/testing";

import { AdminAuthorizeGuard } from "./admin-authorize.guard";
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { MockAuthService } from "&app/@core/auth/Service/mock-auth.service";
import { RouterTestingModule } from "@angular/router/testing";
import { PermissionManagerService } from "&app/@core/services/permission-manager/permission-manager.service";
import { Role } from "&app/@shares/models/role";

describe("AdminAuthorizeGuard", () => {
  let guard: AdminAuthorizeGuard;
  let permissionManagerServiceSpy: jasmine.SpyObj<PermissionManagerService>;

  beforeEach(() => {
    const authSpy = jasmine.createSpyObj("AuthService", ["logout"]);
    const permissionSpy = jasmine.createSpyObj("PermissionManagerService", [
      "getRole",
    ]);

    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      providers: [
        AdminAuthorizeGuard,
        { provide: AuthService, useClass: MockAuthService },
        { provide: AuthService, useValue: authSpy },
        { provide: PermissionManagerService, useValue: permissionSpy },
      ],
    });
    guard = TestBed.inject(AdminAuthorizeGuard);
    permissionManagerServiceSpy = TestBed.inject(
      PermissionManagerService,
    ) as jasmine.SpyObj<PermissionManagerService>;
  });

  it("should allow activation when the user has MANDATAIRE role", () => {
    // Arrange: Set the role to MANDATAIRE
    permissionManagerServiceSpy.getRole.and.returnValue(Role.MANDATAIRE);

    // Act: Call canActivate
    const result = guard.canActivate(null as any, null as any);

    // Assert: Check if the result is true
    expect(result).toBe(true);
  });
});
