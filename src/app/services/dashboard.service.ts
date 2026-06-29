import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Veiculo, VeiculosResponse, VeiculoAPI, VinInfos, VinInfosAPI } from '../models/car';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private http = inject(HttpClient);
  private base  = 'http://localhost:3001';

  getVeiculos(): Observable<Veiculo[]> {
    return this.http
      .get<VeiculosResponse>(`${this.base}/vehicles`)
      .pipe(
        map((res: VeiculosResponse) =>
          res.vehicles.map((v: VeiculoAPI): Veiculo => ({
            id:            v.id,
            vehicle:       v.vehicle,
            volumeTotal:   v.volumetotal,
            connected:     v.connected,
            softwareUpdates: v.softwareUpdates,
            vin:           v.vin,
            img:           v.img,
          }))
        )
      );
  }

  getVinInfos(vin: string): Observable<VinInfos> {
    return this.http
      .post<VinInfosAPI>(`${this.base}/vehicleData`, { vin })
      .pipe(
        map((r: VinInfosAPI): VinInfos => ({
          vin,
          odometro:        r.odometro,
          nivelCombustivel: r.nivelCombustivel,
          status:          r.status,
          lat:             r.lat,
          long:            r.long,
        }))
      );
  }
}
