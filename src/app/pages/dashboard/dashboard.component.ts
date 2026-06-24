import { Component, inject, OnInit } from '@angular/core';
import { CardComponent } from '../../components/card/card.component';
import { CarTableComponent } from '../../components/car-table/car-table.component';
import { DashboardService } from '../../services/dashboard.service';
import { veiculo } from '../../models/car';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CardComponent,
    CarTableComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  dashboardService = inject(DashboardService);

  veiculos: veiculo[] = [];
  veiculoSelecionado: veiculo ={
    id: -1,
    connected: 0,
    volumeTotal: 0,
    softwareUpdate: 0,
    vehicle: "",
    img: "",
    vin: "",
  }
  ngOnInit() {
    this.dashboardService.getVeiculos().subscribe({
      error: () =>{},
      next: (veiculos) => {
 this.veiculos = Object.values(veiculos) as veiculo[];
        this.veiculoSelecionado = veiculos[0];
      }
    })
  }
}