import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  private apiUrl = 'https://localhost:7118/api/Payment';

  constructor(private http: HttpClient) {}

  createOrder(amount: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/CreateOrder`, {
      amount: amount
    });
  }
}