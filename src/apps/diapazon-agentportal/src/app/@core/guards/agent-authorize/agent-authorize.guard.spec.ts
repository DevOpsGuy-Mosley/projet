import { TestBed } from "@angular/core/testing";

import { AgentAuthorizeGuard } from "./agent-authorize.guard";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { ActivatedRouteSnapshot, RouterStateSnapshot } from "@angular/router";

describe("AgentAuthorizeGuard", () => {
  let guard: AgentAuthorizeGuard;
  let fakeauthService: AuthService;
  beforeEach(() => {
    fakeauthService = jasmine.createSpyObj("AuthService", {
      isAuthenticated: undefined,
      logout: undefined,
    });
    TestBed.configureTestingModule({
      providers: [
        AgentAuthorizeGuard,
        { provide: AuthService, useValue: fakeauthService },
      ],
      imports: [HttpClientTestingModule],
    });
    guard = TestBed.inject(AgentAuthorizeGuard);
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
});
