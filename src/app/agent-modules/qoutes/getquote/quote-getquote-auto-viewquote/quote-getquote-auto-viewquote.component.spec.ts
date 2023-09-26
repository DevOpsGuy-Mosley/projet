import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteGetquoteAutoViewquoteComponent } from './quote-getquote-auto-viewquote.component';

describe('QuoteGetquoteAutoViewquoteComponent', () => {
  let component: QuoteGetquoteAutoViewquoteComponent;
  let fixture: ComponentFixture<QuoteGetquoteAutoViewquoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteGetquoteAutoViewquoteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteAutoViewquoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
