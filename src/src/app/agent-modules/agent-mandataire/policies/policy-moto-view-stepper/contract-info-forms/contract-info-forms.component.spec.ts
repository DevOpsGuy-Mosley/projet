import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ContractInfoFormsComponent } from "./contract-info-forms.component";
import {
  TranslateService,
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";

describe("ContractInfoFormsComponent", () => {
  let component: ContractInfoFormsComponent;
  let fixture: ComponentFixture<ContractInfoFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContractInfoFormsComponent],
      providers: [TranslateService],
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
    fixture = TestBed.createComponent(ContractInfoFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
