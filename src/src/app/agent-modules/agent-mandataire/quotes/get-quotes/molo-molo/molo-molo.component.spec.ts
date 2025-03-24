import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MoloMoloComponent } from "./molo-molo.component";

describe("MoloMoloComponent", () => {
  let component: MoloMoloComponent;
  let fixture: ComponentFixture<MoloMoloComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoloMoloComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MoloMoloComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
