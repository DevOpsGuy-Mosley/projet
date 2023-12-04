import { ComponentFixture, TestBed } from "@angular/core/testing";

import { StandartDialogComponent } from "./standart-dialog.component";

describe("StandartDialogComponent", () => {
  let component: StandartDialogComponent;
  let fixture: ComponentFixture<StandartDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StandartDialogComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StandartDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
