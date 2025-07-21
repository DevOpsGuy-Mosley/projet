import { TestBed } from "@angular/core/testing";

import { InsuranceClaimService } from "./insurance-claim.service";

describe("InsuranceClaimService", () => {
  let service: InsuranceClaimService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InsuranceClaimService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
