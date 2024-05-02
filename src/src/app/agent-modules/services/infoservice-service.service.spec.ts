import { TestBed } from "@angular/core/testing";

import { InfoserviceServiceService } from "./infoservice-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { ApiService } from "&app/@core/services/api.service";
import { HttpClient } from "@angular/common/http";

describe("InfoserviceServiceService", () => {
  let service: InfoserviceServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [InfoserviceServiceService, ApiService, HttpClient],
    });
    service = TestBed.inject(InfoserviceServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
