import { ComponentFixture, TestBed } from "@angular/core/testing";
import { SubscriptionFormsContentComponent } from "./subscription-forms-content.component";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { HttpClient, HttpClientModule } from "@angular/common/http";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { CustomMaterialModule } from "&app/@shares";
import { FormBuilder, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { UserService } from "&app/@core/services/user-service";
import { of } from "rxjs";
import { userInfosMock, vehicleDetailsMock } from "../../../@shares/mocks";
// import { Files } from "&app/agent-modules/models/subscriptionDS";
// import * as mockFileUploadUtils from "&app/@shares/mocks/file-upload.utils.mock";

describe("SubscriptionFormsContentComponent", () => {
  let component: SubscriptionFormsContentComponent;
  let fixture: ComponentFixture<SubscriptionFormsContentComponent>;
  let infoservice: InfoserviceServiceService;
  let mockUserService: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    mockUserService = jasmine.createSpyObj("UserService", ["getUserInfos"]);

    await TestBed.configureTestingModule({
      declarations: [SubscriptionFormsContentComponent],
      providers: [
        FormBuilder,
        InfoserviceServiceService,
        { provide: UserService, useValue: mockUserService },
        HttpClient,
      ],
      imports: [
        HttpClientModule,
        FormsModule,
        ReactiveFormsModule,
        BrowserAnimationsModule,
        CustomMaterialModule,
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SubscriptionFormsContentComponent);
    component = fixture.componentInstance;
    infoservice = TestBed.inject(InfoserviceServiceService);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should fetch user details and vehicle list on init", () => {
    mockUserService.getUserInfos.and.returnValue(userInfosMock);

    spyOn(infoservice, "VehicleList").and.returnValue(of(vehicleDetailsMock));

    component.ngOnInit();

    expect(component.agentDtls).toEqual(userInfosMock);
    expect(component.getVechDetailsParam.agentID).toBe("12345");
    expect(infoservice.VehicleList).toHaveBeenCalledWith({
      agentID: "12345",
      type: 1,
    });
    expect(component.vehicleDtls).toEqual(vehicleDetailsMock.vehicleDtls);
  });

  it("should handle empty vehicle details correctly", () => {
    mockUserService.getUserInfos.and.returnValue(userInfosMock);
    vehicleDetailsMock.apistatus = false;
    vehicleDetailsMock.vehicleDtls = [{ make: "", model: [""] }];
    spyOn(infoservice, "VehicleList").and.returnValue(of(vehicleDetailsMock));

    component.ngOnInit();

    expect(component.agentDtls).toEqual(userInfosMock);
    expect(component.getVechDetailsParam.agentID).toBe("12345");
    expect(infoservice.VehicleList).toHaveBeenCalledWith({
      agentID: "12345",
      type: 1,
    });
    expect(component.vehicleDtls).toEqual([{ make: "", model: [""] }]);
  });

  it("should return the correct make from vehiculeDetailsTrackBy", () => {
    const mockItem = { make: "Toyota", model: ["Camry", "Corolla"] };

    // Call the trackBy function
    const result = component.vehiculeDetailsTrackBy(0, mockItem);

    // Expect the result to be the make of the item
    expect(result).toBe("Toyota");
  });

  it("should handle multiple items correctly", () => {
    const mockItems = [
      { make: "Toyota", model: ["Camry", "Corolla"] },
      { make: "Honda", model: ["Civic", "Accord"] },
    ];

    // Call the trackBy function for each item
    mockItems.forEach((item, index) => {
      const result = component.vehiculeDetailsTrackBy(index, item);
      expect(result).toBe(item.make);
    });
  });

  it("should return the correct value from handleTrackBy", () => {
    const mockItem = { label: "Label1", value: "Value1", type: "Type1" };

    // Call the trackBy function
    const result = component.handleTrackBy(0, mockItem);

    // Expect the result to be the value of the item
    expect(result).toBe("Value1");
  });

  it("should handle multiple items correctly", () => {
    const mockItems = [
      { label: "Label1", value: "Value1", type: "Type1" },
      { label: "Label2", value: "Value2", type: "Type2" },
    ];

    // Call the trackBy function for each item
    mockItems.forEach((item, index) => {
      const result = component.handleTrackBy(index, item);
      expect(result).toBe(item.value);
    });
  });

  // it("should upload file and update form correctly", () => {
  //   // Create a mock file
  //   const mockFile: Files = {
  //     content: "",
  //     doctype: 0,
  //     name: "",
  //   };
  //   const mockEvent = {
  //     target: {
  //       files: [mockFile as Files],
  //     },
  //   } as unknown as Event;

  //   // Spy on the uploadFile function
  //   mockFileUploadUtils.uploadFile.and.returnValue(mockFile);

  //   // Call the onUploadFile method
  //   component.onUploadFile(mockEvent);

  //   // Expect the fileUploade and filename to be set correctly
  //   expect(component.fileUploade).toEqual(mockFile);
  //   expect(component.filename).toBe(mockFile.name);

  //   // Expect the form to be patched correctly
  //   expect(
  //     component.chapChapForms.get("subscriptionForms")?.value.uploadFiles,
  //   ).toEqual(mockFile);
  // });

  it('should return "req_field" if ownerContact is required and touched', () => {
    const ownerContact = component.subscriptionForms.get("ownerContact");
    ownerContact?.markAsTouched();
    ownerContact?.setValue("");
    expect(component.phoneErrors).toBe("req_field");
  });

  // it('should return "phone_number_warning" if ownerContact has a pattern error and is dirty', () => {
  //   const ownerContact = component.subscriptionForms.get("ownerContact");
  //   ownerContact?.markAsDirty();
  //   ownerContact?.setValue("invalidPhoneNumber");
  //   expect(component.phoneErrors).toBe("phone_number_warning");
  // });

  it('should return "req_field" if ownerContact is required but not touched or dirty', () => {
    const ownerContact = component.subscriptionForms.get("ownerContact");
    ownerContact?.setValue("");
    expect(component.phoneErrors).toBe("req_field");
  });

  it("should return undefined if there are no errors", () => {
    const ownerContact = component.subscriptionForms.get("ownerContact");
    ownerContact?.setValue("1234567890");
    expect(component.phoneErrors).toBeUndefined();
  });
});
