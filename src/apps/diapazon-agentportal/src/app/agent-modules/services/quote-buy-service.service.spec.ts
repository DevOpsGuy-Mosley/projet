import { TestBed } from "@angular/core/testing";

import { QuoteBuyServiceService } from "./quote-buy-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { ApiService } from "&app/@core/services/api.service";

describe("QuoteBuyServiceService", () => {
  let service: QuoteBuyServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [QuoteBuyServiceService, ApiService],
    });
    service = TestBed.inject(QuoteBuyServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
