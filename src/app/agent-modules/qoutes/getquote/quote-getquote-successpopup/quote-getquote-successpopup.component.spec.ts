import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteGetquoteSuccesspopupComponent } from './quote-getquote-successpopup.component';

describe('QuoteGetquoteSuccesspopupComponent', () => {
  let component: QuoteGetquoteSuccesspopupComponent;
  let fixture: ComponentFixture<QuoteGetquoteSuccesspopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteGetquoteSuccesspopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteSuccesspopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
