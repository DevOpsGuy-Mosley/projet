import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class BasicLoaderService {
  sujectLoader = new BehaviorSubject<boolean>(false);
  isLoading: Observable<boolean> = this.sujectLoader.asObservable();
}
