import { TestBed } from "@angular/core/testing";

import { LifequotecalcServiceService } from "./lifequotecalc-service.service";

describe("LifequotecalcServiceService", () => {
  let service: LifequotecalcServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LifequotecalcServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
