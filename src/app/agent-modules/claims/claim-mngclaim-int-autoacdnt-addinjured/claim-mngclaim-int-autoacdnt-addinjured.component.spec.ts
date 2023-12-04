import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimIntAutoacdntAddinjuredComponent } from "./claim-mngclaim-int-autoacdnt-addinjured.component";

describe("ClaimMngclaimIntAutoacdntAddinjuredComponent", () => {
  let component: ClaimMngclaimIntAutoacdntAddinjuredComponent;
  let fixture: ComponentFixture<ClaimMngclaimIntAutoacdntAddinjuredComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClaimMngclaimIntAutoacdntAddinjuredComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      ClaimMngclaimIntAutoacdntAddinjuredComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
