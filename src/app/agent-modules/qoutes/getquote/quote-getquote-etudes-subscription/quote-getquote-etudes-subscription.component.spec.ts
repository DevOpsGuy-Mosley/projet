import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteGetquoteEtudesSubscriptionComponent } from './quote-getquote-etudes-subscription.component';

describe('QuoteGetquoteEtudesSubscriptionComponent', () => {
  let component: QuoteGetquoteEtudesSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteEtudesSubscriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteGetquoteEtudesSubscriptionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteEtudesSubscriptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
