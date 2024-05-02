import { TestBed } from "@angular/core/testing";

import { PunctualpayServiceService } from "./punctualpay-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("PunctualpayServiceService", () => {
  let service: PunctualpayServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PunctualpayServiceService],
    });
    service = TestBed.inject(PunctualpayServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
