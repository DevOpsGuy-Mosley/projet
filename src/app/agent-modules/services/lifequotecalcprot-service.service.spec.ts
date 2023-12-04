import { TestBed } from "@angular/core/testing";

import { LifequotecalcprotServiceService } from "./lifequotecalcprot-service.service";

describe("LifequotecalcprotServiceService", () => {
  let service: LifequotecalcprotServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LifequotecalcprotServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
