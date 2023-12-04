import { TestBed } from "@angular/core/testing";

import { QuoteBuyServiceService } from "./quote-buy-service.service";

describe("QuoteBuyServiceService", () => {
  let service: QuoteBuyServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(QuoteBuyServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
