import { TestBed } from "@angular/core/testing";

import { CustomerServiceService } from "./customer-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { ApiService } from "&app/@core/services/api.service";

describe("CustomerServiceService", () => {
  let service: CustomerServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CustomerServiceService, ApiService],
    });
    service = TestBed.inject(CustomerServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
