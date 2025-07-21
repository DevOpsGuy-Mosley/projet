import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MotorsOverallConditionComponent } from "./motors-overall-condition.component";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { TableModule } from "primeng/table";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";

describe("MotorsOverallConditionComponent", () => {
  let component: MotorsOverallConditionComponent;
  let fixture: ComponentFixture<MotorsOverallConditionComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MotorsOverallConditionComponent],
      providers: [
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [
        TableModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MotorsOverallConditionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
