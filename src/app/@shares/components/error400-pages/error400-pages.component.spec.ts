import { ComponentFixture, TestBed } from "@angular/core/testing";

import { Error400PagesComponent } from "./error400-pages.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { TranslationService } from "&app/@core/utils";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("Error400PagesComponent", () => {
  let component: Error400PagesComponent;
  let fixture: ComponentFixture<Error400PagesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Error400PagesComponent],
      providers: [TranslationService],
      imports: [...TRANSLATE_MODULES, HttpClientTestingModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Error400PagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
