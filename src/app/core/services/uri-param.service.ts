import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UriParamService {
  private uriParamSubject = new BehaviorSubject<string>('');
  public uriParam$ = this.uriParamSubject.asObservable();

  constructor() {
    // Initialize from localStorage if available
    const storedUriParam = localStorage.getItem('uriParam');
    if (storedUriParam) {
      this.uriParamSubject.next(storedUriParam);
    }
  }

  /**
   * Set the current uriParam
   * @param uriParam The uriParam value
   */
  setUriParam(uriParam: string): void {
    this.uriParamSubject.next(uriParam);
    localStorage.setItem('uriParam', uriParam);
  }

  /**
   * Get the current uriParam value
   * @returns The current uriParam
   */
  getCurrentUriParam(): string {
    return this.uriParamSubject.value;
  }

  /**
   * Get uriParam as Observable
   * @returns Observable of uriParam
   */
  getUriParam(): Observable<string> {
    return this.uriParam$;
  }

  /**
   * Clear the uriParam
   */
  clearUriParam(): void {
    this.uriParamSubject.next('');
    localStorage.removeItem('uriParam');
  }
}