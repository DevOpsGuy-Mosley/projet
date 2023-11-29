import { TestBed } from "@angular/core/testing";

import { PaymenttabGuard } from "./paymenttab.guard";

describe("PaymenttabGuard", () => {
  let guard: PaymenttabGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(PaymenttabGuard);
  });

  it("should be created", () => {
    expect(guard).toBeTruthy();
  });
});
