import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteGetquoteProtectaViewquoteComponent } from './quote-getquote-protecta-viewquote.component';

describe('QuoteGetquoteProtectaViewquoteComponent', () => {
  let component: QuoteGetquoteProtectaViewquoteComponent;
  let fixture: ComponentFixture<QuoteGetquoteProtectaViewquoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteGetquoteProtectaViewquoteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteProtectaViewquoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
