import { TestBed } from "@angular/core/testing";

import { LifequotecalcprotServiceService } from "./lifequotecalcprot-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { ApiService } from "&app/@core/services/api.service";

describe("LifequotecalcprotServiceService", () => {
  let service: LifequotecalcprotServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [LifequotecalcprotServiceService, ApiService],
    });
    service = TestBed.inject(LifequotecalcprotServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
