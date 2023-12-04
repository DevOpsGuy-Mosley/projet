import { TestBed } from "@angular/core/testing";

import { InfoserviceServiceService } from "./infoservice-service.service";

describe("InfoserviceServiceService", () => {
  let service: InfoserviceServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InfoserviceServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
