import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteGetquoteApaSubscriptionComponent } from './quote-getquote-apa-subscription.component';

describe('QuoteGetquoteApaSubscriptionComponent', () => {
  let component: QuoteGetquoteApaSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteApaSubscriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteGetquoteApaSubscriptionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteApaSubscriptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
