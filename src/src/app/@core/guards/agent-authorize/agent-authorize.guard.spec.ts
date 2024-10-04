import { TestBed } from "@angular/core/testing";

import { AgentAuthorizeGuard } from "./agent-authorize.guard";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { AuthService } from "&app/@core/auth/Service/auth.service";
<<<<<<< HEAD
import {
  ActivatedRouteSnapshot,
  Router,
  RouterStateSnapshot,
} from "@angular/router";
=======
import { ActivatedRouteSnapshot, RouterStateSnapshot } from "@angular/router";
>>>>>>> b21350b0 (fix(clean-code): fixing slint warning)
import { RouterTestingModule } from "@angular/router/testing";

describe("AgentAuthorizeGuard", () => {
  let guard: AgentAuthorizeGuard;
  let authService: jasmine.SpyObj<AuthService>;

  beforeEach(() => {
    const authServiceSpy = jasmine.createSpyObj("AuthService", [
      "isAuthenticated",
      "logout",
    ]);
    TestBed.configureTestingModule({
      providers: [
        AgentAuthorizeGuard,
        { provide: AuthService, useValue: authServiceSpy },
      ],
      imports: [HttpClientTestingModule, RouterTestingModule],
    });
    guard = TestBed.inject(AgentAuthorizeGuard);

    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
<<<<<<< HEAD
    TestBed.inject(Router);
=======
>>>>>>> b21350b0 (fix(clean-code): fixing slint warning)
  });

  it("should be created", () => {
    expect(guard).toBeTruthy();
  });

  it("should allow navigation if the user is authenticated", () => {
    guard.isAuthenticated = true;

    const result = guard.canActivate(
      {} as ActivatedRouteSnapshot,
      {} as RouterStateSnapshot,
    );

    expect(result).toBe(true);
  });

  it("should redirect to login if the user is not authenticated", () => {
    guard.isAuthenticated = false;
    // spyOn(router, "parseUrl").and.returnValue("/login");

    // expect(result).toEqual("/login");
    expect(authService.logout).toHaveBeenCalled();
  });
});
