import { Subject } from "rxjs";

export class MockAuthService {
  isLoggedIn$: Subject<boolean> = new Subject<boolean>();

  logout() {
    // Mock logout implementation
  }
}
