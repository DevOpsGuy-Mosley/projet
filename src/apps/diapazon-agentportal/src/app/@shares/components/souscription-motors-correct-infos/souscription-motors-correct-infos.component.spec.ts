import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SouscriptionMotorsCorrectInfosComponent } from "./souscription-motors-correct-infos.component";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";

describe("SouscriptionMotorsCorrectInfosComponent", () => {
  let component: SouscriptionMotorsCorrectInfosComponent;
  let fixture: ComponentFixture<SouscriptionMotorsCorrectInfosComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SouscriptionMotorsCorrectInfosComponent],
      providers: [
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [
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
    fixture = TestBed.createComponent(SouscriptionMotorsCorrectInfosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
