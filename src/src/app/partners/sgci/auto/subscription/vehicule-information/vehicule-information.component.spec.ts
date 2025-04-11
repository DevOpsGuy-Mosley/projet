import { ComponentFixture, TestBed } from "@angular/core/testing";

import { VehiculeInformationComponent } from "./vehicule-information.component";

describe("VehicleInformationComponent", () => {
  let component: VehiculeInformationComponent;
  let fixture: ComponentFixture<VehiculeInformationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehiculeInformationComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(VehiculeInformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
