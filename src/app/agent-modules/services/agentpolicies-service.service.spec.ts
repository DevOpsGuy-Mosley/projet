import { TestBed } from "@angular/core/testing";
import { HttpClientTestingModule } from "@angular/common/http/testing";

import { AgentpoliciesServiceService } from "./agentpolicies-service.service";

describe("AgentpoliciesServiceService", () => {
  let service: AgentpoliciesServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AgentpoliciesServiceService],
    });
    service = TestBed.inject(AgentpoliciesServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
