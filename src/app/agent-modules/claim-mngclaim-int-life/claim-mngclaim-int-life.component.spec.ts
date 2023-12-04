import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimIntLifeComponent } from "./claim-mngclaim-int-life.component";

describe("ClaimMngclaimIntLifeComponent", () => {
  let component: ClaimMngclaimIntLifeComponent;
  let fixture: ComponentFixture<ClaimMngclaimIntLifeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClaimMngclaimIntLifeComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimIntLifeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
