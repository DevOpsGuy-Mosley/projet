import { TestBed } from "@angular/core/testing";

import { ProductdetailsServiceService } from "./productdetails-service.service";

describe("ProductdetailsServiceService", () => {
  let service: ProductdetailsServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductdetailsServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
