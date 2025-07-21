import { TestBed } from "@angular/core/testing";

import { PolicyUpdateServiceService } from "./policy-update-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("PolicyUpdateServiceService", () => {
  let service: PolicyUpdateServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PolicyUpdateServiceService],
    });
    service = TestBed.inject(PolicyUpdateServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
