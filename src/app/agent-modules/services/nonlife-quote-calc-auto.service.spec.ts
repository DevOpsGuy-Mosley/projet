import { TestBed } from "@angular/core/testing";

import { NonlifeQuoteCalcAutoService } from "./nonlife-quote-calc-auto.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("NonlifeQuoteCalcAutoService", () => {
  let service: NonlifeQuoteCalcAutoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [NonlifeQuoteCalcAutoService],
    });
    service = TestBed.inject(NonlifeQuoteCalcAutoService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
