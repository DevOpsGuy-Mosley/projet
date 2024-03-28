import { TestBed } from '@angular/core/testing';

import { BundleLoadingService } from './bundle-loading.service';

describe('BundleLoadingService', () => {
  let service: BundleLoadingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BundleLoadingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
