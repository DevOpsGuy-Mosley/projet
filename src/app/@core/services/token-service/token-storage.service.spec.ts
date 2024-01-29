import { TestBed } from "@angular/core/testing";

import { TokenStorageService } from "./token-storage.service";
import { UserService } from "../user-service";
import { LocalStorageService } from "../localStorageService/local-storage.service";

describe("TokenStorageServiceService", () => {
  let service: TokenStorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TokenStorageService, LocalStorageService, UserService],
    });
    service = TestBed.inject(TokenStorageService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
