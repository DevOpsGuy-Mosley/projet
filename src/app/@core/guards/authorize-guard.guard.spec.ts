import { TestBed } from "@angular/core/testing";

import { AuthorizeGuardGuard } from "./authorize-guard.guard";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { AuthService } from "&app/Service/auth.service";

describe("AuthorizeGuardGuard", () => {
  let guard: AuthorizeGuardGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthorizeGuardGuard, { provide: AuthService, useValue: {} }],
    });
    guard = TestBed.inject(AuthorizeGuardGuard);
  });

  it("should be created", () => {
    expect(guard).toBeTruthy();
  });
});
