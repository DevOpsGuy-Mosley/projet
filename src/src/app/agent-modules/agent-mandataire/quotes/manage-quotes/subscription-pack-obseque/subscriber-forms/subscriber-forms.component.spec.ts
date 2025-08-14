import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SubscriberFormsComponent } from "./subscriber-forms.component";

describe("SubscriberFormsComponent", () => {
  let component: SubscriberFormsComponent;
  let fixture: ComponentFixture<SubscriberFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubscriberFormsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SubscriberFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
