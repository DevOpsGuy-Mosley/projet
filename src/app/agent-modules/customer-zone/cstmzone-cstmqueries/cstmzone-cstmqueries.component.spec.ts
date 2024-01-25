import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CstmzoneCstmqueriesComponent } from "./cstmzone-cstmqueries.component";
import { CustomMaterialModule } from "&app/@shares/modules/custom-material-ui.module";
import { HttpClientModule } from "@angular/common/http";
import { ReactiveFormsModule } from "@angular/forms";

describe("CstmzoneCstmqueriesComponent", () => {
  let component: CstmzoneCstmqueriesComponent;
  let fixture: ComponentFixture<CstmzoneCstmqueriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CstmzoneCstmqueriesComponent],
      imports: [ReactiveFormsModule, HttpClientModule, CustomMaterialModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCstmqueriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
