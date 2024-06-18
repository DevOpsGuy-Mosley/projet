import { TestBed } from "@angular/core/testing";

import { RegisterAccountChapChapService } from "./register-account-chap-chap.service";

describe("RegisterAccountChapChapService", () => {
  let service: RegisterAccountChapChapService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RegisterAccountChapChapService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
