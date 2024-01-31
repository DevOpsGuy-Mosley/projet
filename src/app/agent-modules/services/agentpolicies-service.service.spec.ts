import { TestBed } from "@angular/core/testing";
import { HttpClientTestingModule } from "@angular/common/http/testing";

import { AgentpoliciesServiceService } from "./agentpolicies-service.service";
import { ApiService } from "&app/@core/services/api.service";

describe("AgentpoliciesServiceService", () => {
  let service: AgentpoliciesServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AgentpoliciesServiceService, ApiService],
    });
    service = TestBed.inject(AgentpoliciesServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
