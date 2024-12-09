import { TestBed } from '@angular/core/testing';

import { SaveQuoteBuilderService } from './save-quote-builder.service';

describe('SaveQuoteBuilderService', () => {
  let service: SaveQuoteBuilderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SaveQuoteBuilderService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
