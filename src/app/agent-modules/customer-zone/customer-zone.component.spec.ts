import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CustomerZoneComponent } from "./customer-zone.component";

describe("CustomerZoneComponent", () => {
  let component: CustomerZoneComponent;
  let fixture: ComponentFixture<CustomerZoneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CustomerZoneComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerZoneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
