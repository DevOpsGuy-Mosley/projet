import { TestBed } from "@angular/core/testing";

import { NonlifequotecalcapaServiceService } from "./nonlifequotecalcapa-service.service";

describe("NonlifequotecalcapaServiceService", () => {
  let service: NonlifequotecalcapaServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NonlifequotecalcapaServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
