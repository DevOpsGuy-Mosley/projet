import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimIntAutostprComponent } from "./claim-mngclaim-int-autostpr.component";

describe("ClaimMngclaimIntAutostprComponent", () => {
  let component: ClaimMngclaimIntAutostprComponent;
  let fixture: ComponentFixture<ClaimMngclaimIntAutostprComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClaimMngclaimIntAutostprComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimIntAutostprComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
