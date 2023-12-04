import { TestBed } from "@angular/core/testing";

import { PunctualpayServiceService } from "./punctualpay-service.service";

describe("PunctualpayServiceService", () => {
  let service: PunctualpayServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PunctualpayServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
