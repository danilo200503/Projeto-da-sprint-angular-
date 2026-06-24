import { Component, inject, OnInit } from '@angular/core';
import { CardComponent } from '../../components/card/card.component';
import { CarTableComponent } from '../../components/car-table/car-table.component';
import { DashboardService } from '../../services/dashboard.service';
import { veiculo, VinInfos } from '../../models/car';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CardComponent,
    CarTableComponent,
    CommonModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  dashboardService = inject(DashboardService);

  veiculos: veiculo[] = [];

  veiculoSelecionado: veiculo = {
    id: -1,
    connected: 0,
    volumeTotal: 0,
    softwareUpdate: 0,
    vehicle: '',
    img: '',
    vin: ''
  };
   vininfos: VinInfos= {id: -1, lat: 0, long:0, NivelCombustivel:0, odometro:0, status: "" }
  
   ngOnInit(): void {
  this.dashboardService.getVeiculos().subscribe({
    next: (response: any) => {
       
      this.veiculos = response.vehicles.map((v: any) => ({
        id: v.id,
        vehicle: v.vehicle,
        volumeTotal: v.volumetotal,
        connected: v.connected,
        softwareUpdate: v.softwareUpdates,
        img: v.img,
        vin: v.vin || ''
      }));

      if (this.veiculos.length > 0) {
        this.veiculoSelecionado = this.veiculos[0];
      }
    },

    error: (err) => {
      console.error('Erro ao buscar veículos:', err);
    }
  });
}

onChangeSelect(event: Event): void {
  const id = Number(
    (event.target as HTMLSelectElement).value
  );

  const veiculo = this.veiculos.find(
    (veiculo) => veiculo.id === id
  );

  if (veiculo) {
    this.veiculoSelecionado = veiculo;
  }
}
}