import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyAutoDeclarationComponent } from "./quote-mngquote-buy-auto-declaration.component";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { ThousandsSeparatorModule } from "&app/@core/directives";
import { CustomMaterialModule } from "&app/custom-material-ui/custom-material-ui.module";
import { HttpClientModule } from "@angular/common/http";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatTableModule } from "@angular/material/table";
import { RouterModule } from "@angular/router";
import { TableModule } from "primeng/table";

describe("QuoteMngquoteBuyAutoDeclarationComponent", () => {
  let component: QuoteMngquoteBuyAutoDeclarationComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoDeclarationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyAutoDeclarationComponent],
      providers: [QuoteBuyServiceService],
      imports: [
        ThousandsSeparatorModule,
        RouterModule,
        FormsModule,
        ReactiveFormsModule,
        HttpClientModule,
        CustomMaterialModule,
        TableModule,
        MatTableModule,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoDeclarationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
