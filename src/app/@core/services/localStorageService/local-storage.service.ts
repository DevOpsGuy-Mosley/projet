import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class LocalStorageService {
  setLocalStorage(storageKey: string, storageValues: string) {
    if (storageValues) {
      localStorage.setItem(storageKey, storageValues);
    }
  }

  getLocalStorage(storageKey: string): string {
    return localStorage.getItem(storageKey) as string;
  }

  removeLocalStorage(key: string) {
    localStorage.removeItem(key);
  }
}
