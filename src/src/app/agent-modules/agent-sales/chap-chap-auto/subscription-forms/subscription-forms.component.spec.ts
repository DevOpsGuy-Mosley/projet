import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SubscriptionFormsComponent } from "./subscription-forms.component";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { Energy } from "&app/agent-modules/models/commonDS";
import { AutoChapChapFormulas } from "../../models/chap-chap-auto.modules";
import { By } from "@angular/platform-browser";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { UploadFilesService } from "&app/@core/services/upload-files/upload-files.service";

describe("SubscriptionFormsComponent", () => {
  let component: SubscriptionFormsComponent;
  let fixture: ComponentFixture<SubscriptionFormsComponent>;
  let formBuilder: FormBuilder;
  let uploadFilesService: jasmine.SpyObj<UploadFilesService>;

  beforeEach(async () => {
    const uploadFilesServiceSpy = jasmine.createSpyObj("UploadFilesService", [
      "uploadFileByAsync",
    ]);

    await TestBed.configureTestingModule({
      imports: [
        SubscriptionFormsComponent,
        ReactiveFormsModule,
        BrowserAnimationsModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [
        { provide: UploadFilesService, useValue: uploadFilesServiceSpy },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(SubscriptionFormsComponent);
    component = fixture.componentInstance;

    formBuilder = TestBed.inject(FormBuilder);
    uploadFilesService = TestBed.inject(
      UploadFilesService,
    ) as jasmine.SpyObj<UploadFilesService>;

    component.subscriptionChapChapForms = formBuilder.group({
      subscriptionForms: formBuilder.group({
        energy: [Energy.DEFAULT, Validators.required],
        fiscalPower: ["", Validators.required],
        numberSeats: [0, Validators.required],
        DateFirstCirculation: [new Date(), Validators.required],
        formulas: [AutoChapChapFormulas.DEFAULT, Validators.required],
        contractDuration: ["", Validators.required],
        newValue: ["", Validators.required],
        marketValue: ["", Validators.required],
      }),
    });
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should render the #subscription-forms div with formGroup directive", () => {
    const divElement = fixture.debugElement.query(
      By.css("#subscription-forms"),
    );
    expect(divElement).toBeTruthy();

    // Check class binding
    const nativeElement: HTMLElement = divElement.nativeElement;
    expect(nativeElement.classList).toContain("subscription-forms");
    expect(nativeElement.classList).toContain("mt-5");
  });

  it("should render the mat-label", () => {
    const labelEl = fixture.debugElement.query(
      By.css("#scan-vehicle-registration-doc"),
    );
    expect(labelEl).toBeTruthy();
    expect(labelEl.nativeElement.classList).toContain("label");
  });

  it("should render image with correct src and alt", () => {
    const img = fixture.debugElement.query(By.css("#icon-scan")).nativeElement;
    expect(img).toBeTruthy();
    expect(img.getAttribute("src")).toContain(
      "assets/images/icons/icon-scan.svg",
    );
    expect(img.getAttribute("alt")).toBe("icon-scan");
  });

  it("should render matInput field with readonly and correct attributes", () => {
    const matInput = fixture.debugElement.query(
      By.css("input[matInput]"),
    ).nativeElement;
    expect(matInput).toBeTruthy();
    expect(matInput.hasAttribute("readonly")).toBeTrue();
    expect(matInput.getAttribute("name")).toBe("File");
    expect(matInput.getAttribute("accept")).toContain(".jpg");
  });

  it("should render hidden file input with correct attributes", () => {
    const fileInput = fixture.debugElement.query(
      By.css("input[type=file]"),
    ).nativeElement;
    expect(fileInput).toBeTruthy();
    expect(fileInput.getAttribute("accept")).toContain(".pdf");
    expect(fileInput.classList).toContain("fileControlInput");
  });

  it("should handle file upload and process content", async () => {
    const mockFile = new File(["file content"], "test.txt", {
      type: "text/plain",
    });
    const event = {
      target: {
        files: [mockFile],
      },
    } as unknown as Event;

    const mockFiles = {
      content: "data:text/plain;base64,ZmlsZSBjb250ZW50",
      doctype: 4,
      name: "file-name",
    };
    uploadFilesService.uploadFileByAsync.and.returnValue(
      Promise.resolve(mockFiles),
    );

    await component.handleDownloadVehicleRegistrationDoc(event);

    expect(uploadFilesService.uploadFileByAsync).toHaveBeenCalledWith(event);
    expect(mockFiles.content).toBe("ZmlsZSBjb250ZW50");
  });

  it("should handle file upload error", async () => {
    const mockFile = new File(["file content"], "test.txt", {
      type: "text/plain",
    });
    const event = {
      target: {
        files: [mockFile],
      },
    } as unknown as Event;

    const mockError = new Error("File upload failed");
    uploadFilesService.uploadFileByAsync.and.returnValue(
      Promise.reject(mockError),
    );

    spyOn(console, "error");

    await component.handleDownloadVehicleRegistrationDoc(event);

    expect(uploadFilesService.uploadFileByAsync).toHaveBeenCalledWith(event);
    expect(console.error).toHaveBeenCalledWith(
      "File upload failed:",
      mockError,
    );
  });
});
