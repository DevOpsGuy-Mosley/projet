import { TestBed } from "@angular/core/testing";

import { MoloMoloPaymentStrategyService } from "./molo-molo-payment-strategy.service";

describe("MoloMoloPaymentStrategyService", () => {
  let service: MoloMoloPaymentStrategyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MoloMoloPaymentStrategyService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
