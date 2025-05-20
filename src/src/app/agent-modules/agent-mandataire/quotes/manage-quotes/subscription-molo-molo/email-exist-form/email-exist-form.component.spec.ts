import { ComponentFixture, TestBed } from "@angular/core/testing";

import { EmailExistFormComponent } from "./email-exist-form.component";

describe("EmailExistFormComponent", () => {
  let component: EmailExistFormComponent;
  let fixture: ComponentFixture<EmailExistFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmailExistFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EmailExistFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
