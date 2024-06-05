import { TestBed } from "@angular/core/testing";

import { AdminAuthorizeGuard } from "./admin-authorize.guard";
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { MockAuthService } from "&app/@core/auth/Service/mock-auth.service";
import { RouterTestingModule } from "@angular/router/testing";
import { ActivatedRouteSnapshot, RouterStateSnapshot } from "@angular/router";

describe("AdminAuthorizeGuard", () => {
  let guard: AdminAuthorizeGuard;
  let authService: MockAuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      providers: [
        AdminAuthorizeGuard,
        { provide: AuthService, useClass: MockAuthService },
      ],
    });
    guard = TestBed.inject(AdminAuthorizeGuard);
    authService = TestBed.inject(AuthService) as any;
  });

  it("should allow navigation when user is authenticated", () => {
    // spyOn(authService, "isLoggedIn$").and.returnValue(of(true)); // Simulate authenticated user

    const route: ActivatedRouteSnapshot = {} as any; // Mock ActivatedRouteSnapshot
    const state: RouterStateSnapshot = {} as any; // Mock RouterStateSnapshot

    const canActivateResult = guard.canActivate(route, state);

    expect(canActivateResult).toBe(true);
  });

  it("should redirect to login page when user is not authenticated", () => {
    // spyOn(authService, "isLoggedIn$").and.returnValue(of(false)); // Simulate unauthenticated user
    spyOn(authService, "logout"); // Spy on logout method

    const route: ActivatedRouteSnapshot = {} as any; // Mock ActivatedRouteSnapshot
    const state: RouterStateSnapshot = {} as any; // Mock RouterStateSnapshot

    const canActivateResult = guard.canActivate(route, state);

    expect(canActivateResult).toBe(false);
    expect(authService.logout).toHaveBeenCalled(); // Verify that logout method is called
  });
});
