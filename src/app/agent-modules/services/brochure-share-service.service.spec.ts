import { TestBed } from "@angular/core/testing";

import { BrochureShareServiceService } from "./brochure-share-service.service";

describe("BrochureShareServiceService", () => {
  let service: BrochureShareServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BrochureShareServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
