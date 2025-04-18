import { TestBed } from '@angular/core/testing';

import { SgciAuthService } from './sgci-auth.service';

describe('SgciAuthService', () => {
  let service: SgciAuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SgciAuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
