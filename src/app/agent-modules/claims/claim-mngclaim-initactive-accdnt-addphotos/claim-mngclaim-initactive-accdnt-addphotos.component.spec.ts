import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimInitactiveAccdntAddphotosComponent } from "./claim-mngclaim-initactive-accdnt-addphotos.component";

describe("ClaimMngclaimInitactiveAccdntAddphotosComponent", () => {
  let component: ClaimMngclaimInitactiveAccdntAddphotosComponent;
  let fixture: ComponentFixture<ClaimMngclaimInitactiveAccdntAddphotosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClaimMngclaimInitactiveAccdntAddphotosComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      ClaimMngclaimInitactiveAccdntAddphotosComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
