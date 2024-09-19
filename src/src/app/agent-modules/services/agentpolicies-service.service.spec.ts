import { TestBed } from "@angular/core/testing";
import {
  HttpClientTestingModule,
  HttpTestingController,
} from "@angular/common/http/testing";

import { AgentpoliciesServiceService } from "./agentpolicies-service.service";
import { ApiService } from "&app/@core/services/api.service";
import { UserService } from "&app/@core/services/user-service";

describe("AgentpoliciesServiceService", () => {
  let service: AgentpoliciesServiceService;
  // let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AgentpoliciesServiceService, ApiService, UserService],
    });
    service = TestBed.inject(AgentpoliciesServiceService);
    // httpMock = TestBed.inject(HttpTestingController);
  });

  // afterEach(() => {
  //   httpMock.verify(); // Verify that there are no outstanding requests
  // });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
