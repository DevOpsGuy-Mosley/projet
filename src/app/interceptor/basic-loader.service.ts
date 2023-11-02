import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BasicLoaderService {
  public isLoading:BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  public isHeadnavVisible:BehaviorSubject<boolean> = new BehaviorSubject<boolean>(true);
  constructor() { }
}
