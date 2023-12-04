import { ComponentFixture, TestBed } from "@angular/core/testing";

import { Error500PagesComponent } from "./error500-pages.component";

describe("Error500PagesComponent", () => {
  let component: Error500PagesComponent;
  let fixture: ComponentFixture<Error500PagesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Error500PagesComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Error500PagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
