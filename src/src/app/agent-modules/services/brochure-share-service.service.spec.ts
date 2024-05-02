import { TestBed } from "@angular/core/testing";

import { BrochureShareServiceService } from "./brochure-share-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("BrochureShareServiceService", () => {
  let service: BrochureShareServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [BrochureShareServiceService],
    });
    service = TestBed.inject(BrochureShareServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
