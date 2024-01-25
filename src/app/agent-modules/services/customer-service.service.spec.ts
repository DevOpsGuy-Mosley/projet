import { TestBed } from "@angular/core/testing";

import { CustomerServiceService } from "./customer-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("CustomerServiceService", () => {
  let service: CustomerServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CustomerServiceService],
    });
    service = TestBed.inject(CustomerServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
