import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CountryApi {

  private baseUrl = 'https://api.worldbank.org/v2/country';

  constructor(private http: HttpClient) { }

  getCountryInfo(code: string): Observable<any> {
    const url = `${this.baseUrl}/${code}?format=json`;
    return this.http.get(url);
  }
}
