import { TestBed } from "@angular/core/testing";

import { DialogService } from "./dialog.service";
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from "@angular/material/dialog";

describe("DialogService", () => {
  let service: DialogService;
  const matDialogRefSpy = jasmine.createSpyObj("MatDialogRef", ["close"]);
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: MatDialogRef, useValue: matDialogRefSpy },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [MatDialogModule],
    });
    service = TestBed.inject(DialogService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
