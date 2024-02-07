import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QoutesComponent } from "./qoutes.component";
import { TranslationService } from "&app/@core/utils";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";

describe("QoutesComponent", () => {
  let component: QoutesComponent;
  let fixture: ComponentFixture<QoutesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QoutesComponent],
      providers: [TranslationService],
      imports: [
        NoopAnimationsModule,
        HttpClientTestingModule,
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QoutesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
