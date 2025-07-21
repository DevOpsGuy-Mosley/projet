import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PreciseInformationComponent } from "./precise-information.component";

describe("PreciseInformationComponent", () => {
  let component: PreciseInformationComponent;
  let fixture: ComponentFixture<PreciseInformationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreciseInformationComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PreciseInformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
