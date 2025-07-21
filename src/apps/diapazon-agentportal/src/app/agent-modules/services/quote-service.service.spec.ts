import { TestBed } from "@angular/core/testing";

import { QuoteServiceService } from "./quote-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { ApiService } from "&app/@core/services/api.service";

describe("QuoteServiceService", () => {
  let service: QuoteServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [QuoteServiceService, ApiService],
    });
    service = TestBed.inject(QuoteServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
