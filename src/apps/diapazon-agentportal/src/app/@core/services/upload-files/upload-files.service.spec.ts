import { TestBed } from "@angular/core/testing";

import { UploadFilesService } from "./upload-files.service";

describe("UploadFilesService", () => {
  let service: UploadFilesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UploadFilesService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("should reject if no file is selected", async () => {
    const event = new Event("change");
    Object.defineProperty(event, "target", {
      value: { files: [] },
    });

    await expectAsync(service.uploadFileByAsync(event)).toBeRejectedWithError(
      "No file selected",
    );
  });

  it("should read file as data URL", (done) => {
    const file = new File(["file content"], "test.txt", { type: "text/plain" });

    const mockFileReader = {
      result: "data:text/plain;base64,ZmlsZSBjb250ZW50",
      readAsDataURL: function (this: FileReader) {
        this.onload({
          target: { result: "data:text/plain;base64,ZmlsZSBjb250ZW50" },
        } as ProgressEvent<FileReader>);
      },
      onload: null as any,
      onerror: null as any,
      abort: jasmine.createSpy("abort"),
      addEventListener: jasmine.createSpy("addEventListener"),
      removeEventListener: jasmine.createSpy("removeEventListener"),
      dispatchEvent: jasmine.createSpy("dispatchEvent"),
    };

    spyOn(window, "FileReader").and.returnValue(mockFileReader as any);

    service.readFileAsDataURL(file).then((result) => {
      expect(result).toBe("data:text/plain;base64,ZmlsZSBjb250ZW50");
      done();
    });
  });

  it("should handle file read error", (done) => {
    const file = new File(["file content"], "test.txt", { type: "text/plain" });

    const mockFileReader = {
      result: "",
      readAsDataURL: function (this: FileReader) {
        this.onerror({
          error: new Error("File read error"),
        } as unknown as ProgressEvent<FileReader>);
      },
      onload: null as any,
      onerror: null as any,
      abort: jasmine.createSpy("abort"),
      addEventListener: jasmine.createSpy("addEventListener"),
      removeEventListener: jasmine.createSpy("removeEventListener"),
      dispatchEvent: jasmine.createSpy("dispatchEvent"),
    };

    spyOn(window, "FileReader").and.returnValue(mockFileReader as any);

    service.readFileAsDataURL(file).catch((error) => {
      expect(error.message).toBe("Failed to read file: File read error");
      done();
    });
  });

  it("should upload file and return file details", async () => {
    const mockFile = new File(["file content"], "test.txt", {
      type: "text/plain",
    });
    const event = {
      target: {
        files: [mockFile],
      },
    } as unknown as Event;

    const mockFileReader = {
      result: "data:text/plain;base64,ZmlsZSBjb250ZW50",
      readAsDataURL: function (this: FileReader) {
        this.onload({
          target: { result: this.result },
        } as ProgressEvent<FileReader>);
      },
      onload: null as any,
      onerror: null as any,
      abort: jasmine.createSpy("abort"),
      addEventListener: jasmine.createSpy("addEventListener"),
      removeEventListener: jasmine.createSpy("removeEventListener"),
      dispatchEvent: jasmine.createSpy("dispatchEvent"),
    };

    spyOn(window, "FileReader").and.returnValue(mockFileReader as any);

    const result = await service.uploadFileByAsync(event);
    expect(result).toEqual({
      content: "data:text/plain;base64,ZmlsZSBjb250ZW50",
      doctype: 4,
      name: "test.txt",
    });
  });
});
