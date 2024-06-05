import { TestBed } from '@angular/core/testing';

import { AgentAuthorizeGuard } from './agent-authorize.guard';

describe('AgentAuthorizeGuard', () => {
  let guard: AgentAuthorizeGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(AgentAuthorizeGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
