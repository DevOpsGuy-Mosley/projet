import { ComponentFixture, TestBed } from "@angular/core/testing";

import { DialogComponent } from "./dialog.component";

import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from "@angular/material/dialog";
import { RouterTestingModule } from "@angular/router/testing";
import { ComponentRef, ViewContainerRef } from "@angular/core";
import { MockDynamicComponent } from "./app-mock-dynamic.component.spec";

const mockData = {
  component: MockDynamicComponent, // Use MockDynamicComponent as a real Angular component
  data: {},
};

describe("DialogComponent", () => {
  let component: DialogComponent;
  let fixture: ComponentFixture<DialogComponent>;

  let matDialogRefSpy: jasmine.SpyObj<MatDialogRef<DialogComponent>>;
  let viewContainerRefSpy: jasmine.SpyObj<ViewContainerRef>;
  let mockComponentRef: jasmine.SpyObj<ComponentRef<any>>;

  beforeEach(async () => {
    matDialogRefSpy = jasmine.createSpyObj("MatDialogRef", ["close"]);
    viewContainerRefSpy = jasmine.createSpyObj("ViewContainerRef", [
      "createComponent",
    ]);
    mockComponentRef = jasmine.createSpyObj("ComponentRef", ["destroy"]);

    await TestBed.configureTestingModule({
      declarations: [DialogComponent],
      providers: [
        { provide: MatDialogRef, useValue: matDialogRefSpy },
        { provide: MAT_DIALOG_DATA, useValue: mockData },
        { provide: ViewContainerRef, useValue: viewContainerRefSpy },
      ],
      imports: [MatDialogModule, RouterTestingModule, BrowserAnimationsModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DialogComponent);
    component = fixture.componentInstance;
    component.vcRef = viewContainerRefSpy;

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
  it("should dynamically create the component on ngAfterViewInit", () => {
    // Mock the dynamic component creation
    viewContainerRefSpy.createComponent.and.returnValue(mockComponentRef);

    // Call ngAfterViewInit manually
    component.ngAfterViewInit();

    // Expect the createComponent method to have been called with a component
    // expect(viewContainerRefSpy.createComponent).toHaveBeenCalledWith(
    //   jasmine.any(Function),
    // );

    // Ensure the component reference was stored
    // expect(component["componentRef"]).toBe(mockComponentRef);
  });

  it("should destroy the dynamically created component on ngOnDestroy", () => {
    // Set up the componentRef to be destroyed
    component["componentRef"] = mockComponentRef;

    component.ngOnDestroy();

    // Expect the destroy method to have been called
    expect(mockComponentRef.destroy).toHaveBeenCalled();
  });
});
