import { TestBed } from "@angular/core/testing";

import { PaymenttabGuard } from "./paymenttab.guard";
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("PaymenttabGuard", () => {
  let guard: PaymenttabGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PaymenttabGuard, { provide: AuthService, useValue: {} }],
      imports: [HttpClientTestingModule],
    });
    guard = TestBed.inject(PaymenttabGuard);
  });

  it("should be created", () => {
    expect(guard).toBeTruthy();
  });
});
