import { TestBed } from "@angular/core/testing";

import { AgentpoliciesServiceService } from "./agentpolicies-service.service";

describe("AgentpoliciesServiceService", () => {
  let service: AgentpoliciesServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AgentpoliciesServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
