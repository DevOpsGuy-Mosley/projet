import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgntcrnrPayclctComponent } from "./agntcrnr-payclct.component";
import { CustomMaterialModule, SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { TableModule } from "primeng/table";

describe("AgntcrnrPayclctComponent", () => {
  let component: AgntcrnrPayclctComponent;
  let fixture: ComponentFixture<AgntcrnrPayclctComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgntcrnrPayclctComponent],
      imports: [
        SharedTestingModules,
        TableModule,
        FormsModule,
        ReactiveFormsModule,
        CustomMaterialModule,
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgntcrnrPayclctComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
