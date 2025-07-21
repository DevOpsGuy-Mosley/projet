import { TestBed } from "@angular/core/testing";

import { LeadsserviceService } from "./leadsservice.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { DatePipe } from "@angular/common";

describe("LeadsserviceService", () => {
  let service: LeadsserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [LeadsserviceService, DatePipe],
    });
    service = TestBed.inject(LeadsserviceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
