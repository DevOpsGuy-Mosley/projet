import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteGetquoteEtudesViewquoteComponent } from './quote-getquote-etudes-viewquote.component';

describe('QuoteGetquoteEtudesViewquoteComponent', () => {
  let component: QuoteGetquoteEtudesViewquoteComponent;
  let fixture: ComponentFixture<QuoteGetquoteEtudesViewquoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteGetquoteEtudesViewquoteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteEtudesViewquoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
