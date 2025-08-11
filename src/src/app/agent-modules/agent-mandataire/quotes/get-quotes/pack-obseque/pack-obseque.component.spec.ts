import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PackObsequeComponent } from "./pack-obseque.component";

describe("PackObsequeComponent", () => {
  let component: PackObsequeComponent;
  let fixture: ComponentFixture<PackObsequeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PackObsequeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PackObsequeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
