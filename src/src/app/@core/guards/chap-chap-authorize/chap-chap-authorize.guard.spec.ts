import { TestBed } from "@angular/core/testing";

import { ChapChapAuthorizeGuard } from "./chap-chap-authorize.guard";

describe("ChapChapAuthorizeGuard", () => {
  let guard: ChapChapAuthorizeGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(ChapChapAuthorizeGuard);
  });

  it("should be created", () => {
    expect(guard).toBeTruthy();
  });
});
