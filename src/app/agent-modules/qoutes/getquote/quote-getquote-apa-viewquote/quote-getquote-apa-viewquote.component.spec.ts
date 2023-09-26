import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteGetquoteApaViewquoteComponent } from './quote-getquote-apa-viewquote.component';

describe('QuoteGetquoteApaViewquoteComponent', () => {
  let component: QuoteGetquoteApaViewquoteComponent;
  let fixture: ComponentFixture<QuoteGetquoteApaViewquoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteGetquoteApaViewquoteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteApaViewquoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
