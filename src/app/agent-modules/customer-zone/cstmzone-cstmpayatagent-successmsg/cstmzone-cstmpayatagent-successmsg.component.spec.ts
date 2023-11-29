import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CstmzoneCstmpayatagentSuccessmsgComponent } from "./cstmzone-cstmpayatagent-successmsg.component";

describe("CstmzoneCstmpayatagentSuccessmsgComponent", () => {
  let component: CstmzoneCstmpayatagentSuccessmsgComponent;
  let fixture: ComponentFixture<CstmzoneCstmpayatagentSuccessmsgComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CstmzoneCstmpayatagentSuccessmsgComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      CstmzoneCstmpayatagentSuccessmsgComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
