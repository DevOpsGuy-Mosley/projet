import { TestBed } from '@angular/core/testing';

import { AutoMakeService } from './auto-make.service';

describe('AutoMakeService', () => {
  let service: AutoMakeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AutoMakeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
