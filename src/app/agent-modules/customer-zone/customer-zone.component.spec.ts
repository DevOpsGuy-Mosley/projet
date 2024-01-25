import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CustomerZoneComponent } from "./customer-zone.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("CustomerZoneComponent", () => {
  let component: CustomerZoneComponent;
  let fixture: ComponentFixture<CustomerZoneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CustomerZoneComponent],
      imports: [...TRANSLATE_MODULES],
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
