import { TestBed } from "@angular/core/testing";

import { ProductdetailsServiceService } from "./productdetails-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("ProductdetailsServiceService", () => {
  let service: ProductdetailsServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductdetailsServiceService],
    });
    service = TestBed.inject(ProductdetailsServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
