import { TestBed } from "@angular/core/testing";

import { PaymenttabGuard } from "./paymenttab.guard";
import { AuthService } from "&app/Service/auth.service";

describe("PaymenttabGuard", () => {
  let guard: PaymenttabGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PaymenttabGuard, AuthService],
    });
    guard = TestBed.inject(PaymenttabGuard);
  });

  it("should be created", () => {
    expect(guard).toBeTruthy();
  });
});
