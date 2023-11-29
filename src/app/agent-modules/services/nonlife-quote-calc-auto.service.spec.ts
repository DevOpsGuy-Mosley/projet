import { TestBed } from "@angular/core/testing";

import { NonlifeQuoteCalcAutoService } from "./nonlife-quote-calc-auto.service";

describe("NonlifeQuoteCalcAutoService", () => {
  let service: NonlifeQuoteCalcAutoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NonlifeQuoteCalcAutoService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
