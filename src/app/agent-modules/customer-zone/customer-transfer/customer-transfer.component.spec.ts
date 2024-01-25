import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CustomerTransferComponent } from "./customer-transfer.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { HttpClientModule } from "@angular/common/http";

describe("CustomerTransferComponent", () => {
  let component: CustomerTransferComponent;
  let fixture: ComponentFixture<CustomerTransferComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CustomerTransferComponent],
      imports: [FormsModule, ReactiveFormsModule, HttpClientModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerTransferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
