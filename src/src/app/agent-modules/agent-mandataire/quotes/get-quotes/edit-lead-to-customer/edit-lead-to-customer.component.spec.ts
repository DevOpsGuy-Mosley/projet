import { ComponentFixture, TestBed } from "@angular/core/testing";

import { EditLeadToCustomerComponent } from "./edit-lead-to-customer.component";

describe("EditLeadToCustomerComponent", () => {
  let component: EditLeadToCustomerComponent;
  let fixture: ComponentFixture<EditLeadToCustomerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditLeadToCustomerComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditLeadToCustomerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
