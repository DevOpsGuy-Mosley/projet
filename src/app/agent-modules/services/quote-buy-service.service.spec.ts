import { TestBed } from "@angular/core/testing";

import { QuoteBuyServiceService } from "./quote-buy-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("QuoteBuyServiceService", () => {
  let service: QuoteBuyServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [QuoteBuyServiceService],
    });
    service = TestBed.inject(QuoteBuyServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
