import { TestBed } from "@angular/core/testing";

import { LifequotecalcprotServiceService } from "./lifequotecalcprot-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("LifequotecalcprotServiceService", () => {
  let service: LifequotecalcprotServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [LifequotecalcprotServiceService],
    });
    service = TestBed.inject(LifequotecalcprotServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
