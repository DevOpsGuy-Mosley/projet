import { TestBed } from "@angular/core/testing";

import { LeadsserviceService } from "./leadsservice.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("LeadsserviceService", () => {
  let service: LeadsserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [LeadsserviceService],
    });
    service = TestBed.inject(LeadsserviceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
