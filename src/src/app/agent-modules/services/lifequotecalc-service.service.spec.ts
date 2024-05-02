import { TestBed } from "@angular/core/testing";

import { LifequotecalcServiceService } from "./lifequotecalc-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("LifequotecalcServiceService", () => {
  let service: LifequotecalcServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [LifequotecalcServiceService],
    });
    service = TestBed.inject(LifequotecalcServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
