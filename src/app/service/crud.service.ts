import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
 
export class Census {
  _id!: string;
  number_of_people!: number;
  street!: string;
  city!: string;
  state!: string;
  zip_code!: string;
  year!: number;
  census_taker_name!: string;
}
 
@Injectable({
  providedIn: 'root'
})
export class CrudService {
  REST_API: string = 'http://localhost:8000/api';
  httpHeaders = new HttpHeaders().set('Content-Type', 'application/json');
 
  constructor(private httpClient: HttpClient) { }
 
  // Get all census records
  GetCensus(): Observable<any> {
    return this.httpClient.get(`${this.REST_API}/`);
  }
 
  // Add census record
  AddCensus(data: Census): Observable<any> {
    let API_URL = `${this.REST_API}/add-census`;
    return this.httpClient.post(API_URL, data)
      .pipe(catchError(this.handleError));
  }
 
  // Get single census record
  GetSingleCensus(id: any): Observable<any> {
    let API_URL = `${this.REST_API}/get-census/${id}`;
    return this.httpClient.get(API_URL)
      .pipe(catchError(this.handleError));
  }
 
  // Update census record
  UpdateCensus(id: any, data: any): Observable<any> {
    let API_URL = `${this.REST_API}/update-census/${id}`;
    return this.httpClient.put(API_URL, data, { headers: this.httpHeaders })
      .pipe(catchError(this.handleError));
  }
 
  // Delete census record
  DeleteCensus(id: any): Observable<any> {
    let API_URL = `${this.REST_API}/delete-census/${id}`;
    return this.httpClient.delete(API_URL, { headers: this.httpHeaders })
      .pipe(catchError(this.handleError));
  }
 
  // Error handler
  handleError(error: HttpErrorResponse) {
    let errorMessage = '';
    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else {
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    console.log(errorMessage);
    return throwError(errorMessage);
  }
}