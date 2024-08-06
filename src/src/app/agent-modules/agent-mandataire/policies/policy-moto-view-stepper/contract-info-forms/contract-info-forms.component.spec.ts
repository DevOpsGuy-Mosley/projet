import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ContractInfoFormsComponent } from "./contract-info-forms.component";

describe("ContractInfoFormsComponent", () => {
  let component: ContractInfoFormsComponent;
  let fixture: ComponentFixture<ContractInfoFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContractInfoFormsComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ContractInfoFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
