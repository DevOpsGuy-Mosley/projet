import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class BasicLoaderService {
  isLoading: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
}
