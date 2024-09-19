import { TestBed } from "@angular/core/testing";

import { AgentAuthorizeGuard } from "./agent-authorize.guard";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("AgentAuthorizeGuard", () => {
  let guard: AgentAuthorizeGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AgentAuthorizeGuard],
      imports: [HttpClientTestingModule],
    });
    guard = TestBed.inject(AgentAuthorizeGuard);
  });

  it("should be created", () => {
    expect(guard).toBeTruthy();
  });
});
