import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteGetquoteRetraiteViewquoteComponent } from './quote-getquote-retraite-viewquote.component';

describe('QuoteGetquoteRetraiteViewquoteComponent', () => {
  let component: QuoteGetquoteRetraiteViewquoteComponent;
  let fixture: ComponentFixture<QuoteGetquoteRetraiteViewquoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteGetquoteRetraiteViewquoteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteRetraiteViewquoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
