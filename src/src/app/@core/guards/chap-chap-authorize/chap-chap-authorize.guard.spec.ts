import { TestBed } from "@angular/core/testing";

import { ChapChapAuthorizeGuard } from "./chap-chap-authorize.guard";
import { MockAuthService } from "&app/@core/auth/Service/mock-auth.service";
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { RouterTestingModule } from "@angular/router/testing";

describe("ChapChapAuthorizeGuard", () => {
  let guard: ChapChapAuthorizeGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ChapChapAuthorizeGuard,

        { provide: AuthService, useClass: MockAuthService },
      ],
      imports: [HttpClientTestingModule, RouterTestingModule],
    });
    guard = TestBed.inject(ChapChapAuthorizeGuard);
<<<<<<< HEAD
    TestBed.inject(AuthService) as any;
=======
>>>>>>> b21350b0 (fix(clean-code): fixing slint warning)
  });

  it("should be created", () => {
    expect(guard).toBeTruthy();
  });
});
