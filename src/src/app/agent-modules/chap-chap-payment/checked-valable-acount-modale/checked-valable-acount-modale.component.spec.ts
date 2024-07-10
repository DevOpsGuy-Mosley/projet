import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CheckedValableAcountModaleComponent } from "./checked-valable-acount-modale.component";

describe("CheckedValableAcountModaleComponent", () => {
  let component: CheckedValableAcountModaleComponent;
  let fixture: ComponentFixture<CheckedValableAcountModaleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CheckedValableAcountModaleComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CheckedValableAcountModaleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
