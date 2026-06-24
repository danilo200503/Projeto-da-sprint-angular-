import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { veiculo } from '../models/car';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  http = inject(HttpClient);

  getVeiculos(): Observable<veiculo[]> {
    return this.http.get<veiculo[]>(
      'http://localhost:3001/vehicles'
    );
  }

  getVinInfos() {

  }
}