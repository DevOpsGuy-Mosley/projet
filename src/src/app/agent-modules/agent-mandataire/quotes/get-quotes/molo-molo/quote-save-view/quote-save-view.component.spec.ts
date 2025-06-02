import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteSaveViewComponent } from "./quote-save-view.component";
import { TableModule } from "primeng/table";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { TranslationService } from "&app/@core/utils";
import { PeriodicityLife } from "&app/agent-modules/models/molo-molo.module";
import { MoloMoloService } from "&app/agent-modules/services/molo-molo/molo-molo.service";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { Router } from "@angular/router";

describe("QuoteSaveViewComponent", () => {
  let component: QuoteSaveViewComponent;
  let fixture: ComponentFixture<QuoteSaveViewComponent>;

  beforeEach(async () => {
    const moloSpy = jasmine.createSpyObj("MoloMoloService", [
      "postQuotesSaveQuote",
    ]);
    const loaderSpy = jasmine.createSpyObj("BasicLoaderService", [
      "handleBundleLoading",
    ]);
    const routeSpy = jasmine.createSpyObj("Router", ["navigate"]);
    const spy = jasmine.createSpyObj("TranslationService", [
      "handleTranslation",
    ]);
    await TestBed.configureTestingModule({
      imports: [
        TableModule,
        HttpClientTestingModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader, // avoids real HTTP requests
          },
        }),
        NoopAnimationsModule,
      ],
      providers: [
        { provide: TranslationService, useValue: spy },
        { provide: MoloMoloService, useValue: moloSpy },
        { provide: BasicLoaderService, useValue: loaderSpy },
        { provide: Router, useValue: routeSpy },
      ],
      declarations: [QuoteSaveViewComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(QuoteSaveViewComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it('should return "WEEKLY" for PeriodicityLife.WEEKLY', () => {
    const result = component.formatPeriodicity(PeriodicityLife.WEEKLY);
    expect(result).toBe("WEEKLY");
  });

  it('should return "MONTHLY" for PeriodicityLife.MONTHLY', () => {
    const result = component.formatPeriodicity(PeriodicityLife.MONTHLY);
    expect(result).toBe("MONTHLY");
  });

  it('should return "QUARTERLY" for PeriodicityLife.QUARTERLY', () => {
    const result = component.formatPeriodicity(PeriodicityLife.QUARTERLY);
    expect(result).toBe("QUARTERLY");
  });

  it('should return "SEMI_ANNUAL" for PeriodicityLife.BIANNUAL', () => {
    const result = component.formatPeriodicity(PeriodicityLife.BIANNUAL);
    expect(result).toBe("SEMI_ANNUAL");
  });

  it('should return "ANNUAL" for PeriodicityLife.YEARLY', () => {
    const result = component.formatPeriodicity(PeriodicityLife.YEARLY);
    expect(result).toBe("ANNUAL");
  });

  it("should return an empty string for a value not in the map", () => {
    const result = component.formatPeriodicity(9999);
    expect(result).toBe("");
  });
});
