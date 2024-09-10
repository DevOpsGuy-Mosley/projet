import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubscriptionVoyageComponent } from './subscription-voyage.component';

describe('SubscriptionVoyageComponent', () => {
  let component: SubscriptionVoyageComponent;
  let fixture: ComponentFixture<SubscriptionVoyageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SubscriptionVoyageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SubscriptionVoyageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
