import { TestBed } from '@angular/core/testing';

import { ChapChapAutoValidatorService } from './chap-chap-auto-validator.service';

describe('ChapChapAutoValidatorService', () => {
  let service: ChapChapAutoValidatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChapChapAutoValidatorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
