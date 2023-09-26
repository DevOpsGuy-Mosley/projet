import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteGetquoteSolidasViewquoteComponent } from './quote-getquote-solidas-viewquote.component';

describe('QuoteGetquoteSolidasViewquoteComponent', () => {
  let component: QuoteGetquoteSolidasViewquoteComponent;
  let fixture: ComponentFixture<QuoteGetquoteSolidasViewquoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteGetquoteSolidasViewquoteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteSolidasViewquoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
