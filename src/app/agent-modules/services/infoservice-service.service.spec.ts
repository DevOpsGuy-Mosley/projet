import { TestBed } from "@angular/core/testing";

import { InfoserviceServiceService } from "./infoservice-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("InfoserviceServiceService", () => {
  let service: InfoserviceServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [InfoserviceServiceService],
    });
    service = TestBed.inject(InfoserviceServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
