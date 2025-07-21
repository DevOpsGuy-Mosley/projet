import { TestBed } from "@angular/core/testing";

import { QueryServiceService } from "./query-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("QueryServiceService", () => {
  let service: QueryServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [QueryServiceService],
    });
    service = TestBed.inject(QueryServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
