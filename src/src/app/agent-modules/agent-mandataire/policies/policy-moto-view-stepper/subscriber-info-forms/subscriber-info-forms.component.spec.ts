import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SubscriberInfoFormsComponent } from "./subscriber-info-forms.component";

describe("SubscriberInfoFormsComponent", () => {
  let component: SubscriberInfoFormsComponent;
  let fixture: ComponentFixture<SubscriberInfoFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SubscriberInfoFormsComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SubscriberInfoFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
