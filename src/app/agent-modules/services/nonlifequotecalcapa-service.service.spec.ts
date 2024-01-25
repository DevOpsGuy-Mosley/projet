import { TestBed } from "@angular/core/testing";

import { NonlifequotecalcapaServiceService } from "./nonlifequotecalcapa-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("NonlifequotecalcapaServiceService", () => {
  let service: NonlifequotecalcapaServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [NonlifequotecalcapaServiceService],
    });
    service = TestBed.inject(NonlifequotecalcapaServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
