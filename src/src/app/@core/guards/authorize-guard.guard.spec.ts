import { TestBed } from "@angular/core/testing";

import { AuthorizeGuardGuard } from "./authorize-guard.guard";
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { MockAuthService } from "&app/@core/auth/Service/mock-auth.service";
import { RouterTestingModule } from "@angular/router/testing";

describe("AuthorizeGuardGuard", () => {
  let guard: AuthorizeGuardGuard;
  let authService: MockAuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      providers: [
        AuthorizeGuardGuard,
        { provide: AuthService, useClass: MockAuthService },
      ],
    });
    guard = TestBed.inject(AuthorizeGuardGuard);
    authService = TestBed.inject(AuthService) as unknown as MockAuthService;
  });

  it("should be created", () => {
    expect(guard).toBeTruthy();
  });
  it("should allow navigation if the user is authenticated", () => {
    // Set isAuthenticated to true
    authService.isLoggedIn$.next(true);

    const result = guard.canActivate();

    expect(result).toBe(true);
  });

  it("should call authService.logout and return false if the user is not authenticated", () => {
    // Set isAuthenticated to false
    authService.isLoggedIn$.next(false);
    spyOn(authService, "logout");

    const result = guard.canActivate();

    expect(authService.logout).toHaveBeenCalled();
    expect(result).toBe(false);
  });

  it("should subscribe to authService.isLoggedIn$", () => {
    // Trigger the subscription by emitting a value
    authService.isLoggedIn$.next(true);

    expect(guard.isAuthenticated).toBe(true);

    // Trigger the subscription by emitting another value
    authService.isLoggedIn$.next(false);

    expect(guard.isAuthenticated).toBe(false);
  });
});
