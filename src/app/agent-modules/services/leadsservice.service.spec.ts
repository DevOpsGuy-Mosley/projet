import { TestBed } from "@angular/core/testing";

import { LeadsserviceService } from "./leadsservice.service";

describe("LeadsserviceService", () => {
  let service: LeadsserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LeadsserviceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
