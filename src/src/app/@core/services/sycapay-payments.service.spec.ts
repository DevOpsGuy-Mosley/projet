import { TestBed } from "@angular/core/testing";

import { SycapayPaymentsService } from "./sycapay-payments.service";

describe("SycapayPaymentsService", () => {
  let service: SycapayPaymentsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SycapayPaymentsService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
