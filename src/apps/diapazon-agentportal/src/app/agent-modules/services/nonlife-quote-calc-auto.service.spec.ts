import { TestBed } from "@angular/core/testing";

import { NonlifeQuoteCalcAutoService } from "./nonlife-quote-calc-auto.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { CommonService } from "../commonutilservices/common.service";

describe("NonlifeQuoteCalcAutoService", () => {
  let service: NonlifeQuoteCalcAutoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [NonlifeQuoteCalcAutoService, CommonService],
    });
    service = TestBed.inject(NonlifeQuoteCalcAutoService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
