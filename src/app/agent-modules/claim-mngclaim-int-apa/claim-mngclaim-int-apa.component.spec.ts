import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimIntApaComponent } from "./claim-mngclaim-int-apa.component";

describe("ClaimMngclaimIntApaComponent", () => {
  let component: ClaimMngclaimIntApaComponent;
  let fixture: ComponentFixture<ClaimMngclaimIntApaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClaimMngclaimIntApaComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimIntApaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
