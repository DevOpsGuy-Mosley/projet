import { TestBed } from "@angular/core/testing";

import { PolicyUpdateServiceService } from "./policy-update-service.service";

describe("PolicyUpdateServiceService", () => {
  let service: PolicyUpdateServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PolicyUpdateServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
