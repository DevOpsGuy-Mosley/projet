import { TestBed } from "@angular/core/testing";

import { MoloMoloPaymentDataFormBuilderService } from "./molo-molo-payment-data-form-builder.service";

describe("MoloMoloPaymentDataFormBuilderService", () => {
  let service: MoloMoloPaymentDataFormBuilderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MoloMoloPaymentDataFormBuilderService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
