import { TestBed } from "@angular/core/testing";

import { QuoteProtectaConcludeServiceService } from "./quote-protecta-conclude-service.service";

describe("QuoteProtectaConcludeServiceService", () => {
  let service: QuoteProtectaConcludeServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(QuoteProtectaConcludeServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
