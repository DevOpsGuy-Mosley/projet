import { TestBed } from "@angular/core/testing";

import { OcrAgentService } from "./ocr-agent.service";

describe("OcrAgentService", () => {
  let service: OcrAgentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OcrAgentService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
