import { TestBed } from "@angular/core/testing";

import { QuoteProtectaConcludeServiceService } from "./quote-protecta-conclude-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("QuoteProtectaConcludeServiceService", () => {
  let service: QuoteProtectaConcludeServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [QuoteProtectaConcludeServiceService],
    });
    service = TestBed.inject(QuoteProtectaConcludeServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
