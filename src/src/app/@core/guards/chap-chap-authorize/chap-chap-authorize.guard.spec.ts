import { TestBed } from "@angular/core/testing";

import { ChapChapAuthorizeGuard } from "./chap-chap-authorize.guard";
import { ActivatedRouteSnapshot, RouterStateSnapshot } from "@angular/router";
import { MockAuthService } from "&app/@core/auth/Service/mock-auth.service";
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { RouterTestingModule } from "@angular/router/testing";

describe("ChapChapAuthorizeGuard", () => {
  let guard: ChapChapAuthorizeGuard;
  let authService: MockAuthService;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ChapChapAuthorizeGuard,

        { provide: AuthService, useClass: MockAuthService },
      ],
      imports: [HttpClientTestingModule, RouterTestingModule],
    });
    guard = TestBed.inject(ChapChapAuthorizeGuard);
    authService = TestBed.inject(AuthService) as any;
  });

  it("should be created", () => {
    expect(guard).toBeTruthy();
  });

  // it("should allow navigation when user is authenticated", () => {
  //   // spyOn(authService, "isLoggedIn$").and.returnValue(of(true)); // Simulate authenticated user

  //   const route: ActivatedRouteSnapshot = {} as any; // Mock ActivatedRouteSnapshot
  //   const state: RouterStateSnapshot = {} as any; // Mock RouterStateSnapshot

  //   const canActivateResult = guard.canActivate(route, state);

  //   expect(canActivateResult).toBe(true);
  // });

  // it("should redirect to login page when user is not authenticated", () => {
  //   // spyOn(authService, "isLoggedIn$").and.returnValue(of(false)); // Simulate unauthenticated user
  //   spyOn(authService, "logout"); // Spy on logout method

  //   const route: ActivatedRouteSnapshot = {} as any; // Mock ActivatedRouteSnapshot
  //   const state: RouterStateSnapshot = {} as any; // Mock RouterStateSnapshot

  //   const canActivateResult = guard.canActivate(route, state);

  //   expect(canActivateResult).toBe(false);
  //   expect(authService.logout).toHaveBeenCalled(); // Verify that logout method is called
  // });
});
