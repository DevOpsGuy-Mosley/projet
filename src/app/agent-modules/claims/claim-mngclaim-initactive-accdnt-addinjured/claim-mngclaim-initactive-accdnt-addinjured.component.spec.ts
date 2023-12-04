import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimInitactiveAccdntAddinjuredComponent } from "./claim-mngclaim-initactive-accdnt-addinjured.component";

describe("ClaimMngclaimInitactiveAccdntAddinjuredComponent", () => {
  let component: ClaimMngclaimInitactiveAccdntAddinjuredComponent;
  let fixture: ComponentFixture<ClaimMngclaimInitactiveAccdntAddinjuredComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClaimMngclaimInitactiveAccdntAddinjuredComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      ClaimMngclaimInitactiveAccdntAddinjuredComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
