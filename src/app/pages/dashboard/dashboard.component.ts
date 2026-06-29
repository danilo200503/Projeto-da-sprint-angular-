import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenuComponent } from '../../components/menu/menu.component';
import { CardComponent } from '../../components/card/card.component';
import { CarTableComponent } from '../../components/car-table/car-table.component';
import { DashboardService } from '../../services/dashboard.service';
import { ThemeService } from '../../services/theme.service';
import { Veiculo, VinInfos } from '../../models/car';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, MenuComponent, CardComponent, CarTableComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private dashboardService = inject(DashboardService);
  private themeService     = inject(ThemeService);

  veiculos: Veiculo[] = [];

  veiculoSelecionadoId = 0;

  veiculoSelecionado: Veiculo = {
    id: 0, vehicle: '', volumeTotal: 0,
    connected: 0, softwareUpdates: 0, vin: '', img: ''
  };

  vinInfos: VinInfos = {
    vin: '', odometro: 0, nivelCombustivel: 0,
    status: '', lat: 0, long: 0
  };

  vinBusca         = '';
  vinBuscaResult: VinInfos | null = null;
  vinNaoEncontrado = false;
  loadingVin       = false;
  loadingVeiculos  = true;

  private imgFallback: [string, string][] = [
    ['mustang',      'mustang.png'],
    ['bronco sport', 'broncoSport.png'],
    ['bronco',       'broncoSport.png'],
    ['territory',    'territory.png'],
    ['ranger',       'ranger.png'],
  ];

  getCarImg(v: Veiculo): string {
    return v.img || this.localImg(v.vehicle);
  }

  private localImg(vehicleName: string): string {
    const name = vehicleName.toLowerCase();
    for (const [key, file] of this.imgFallback) {
      if (name.includes(key)) return file;
    }
    return 'ranger.png';
  }

  onImgError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = this.localImg(this.veiculoSelecionado.vehicle);
  }

  statusLabel(s: string): string {
    return s === 'on' ? 'ONLINE' : 'OFFLINE';
  }

  isOnline(s: string): boolean {
    return s === 'on';
  }

  ngOnInit() {
    this.themeService.init();

    this.dashboardService.getVeiculos().subscribe({
      next: (data) => {
        this.veiculos        = data;
        this.loadingVeiculos = false;
        if (data.length > 0) {
          this.veiculoSelecionado   = data[0];
          this.veiculoSelecionadoId = data[0].id;
          this.carregarVinInfos(data[0].vin);
        }
      },
      error: (err) => {
        console.error('Erro ao carregar veículos', err);
        this.loadingVeiculos = false;
      }
    });
  }

  onSelectChange(id: number) {
    const v = this.veiculos.find(x => x.id === Number(id));
    if (v) {
      this.veiculoSelecionado = v;
      this.carregarVinInfos(v.vin);
    }
  }

  carregarVinInfos(vin: string) {
    if (!vin) return;
    this.dashboardService.getVinInfos(vin).subscribe({
      next:  (data) => { this.vinInfos = data; },
      error: (err)  => { console.error('Erro ao carregar VIN', err); }
    });
  }

  buscarPorVin() {
    const vin = this.vinBusca.trim();
    if (!vin) return;

    this.loadingVin      = true;
    this.vinNaoEncontrado = false;
    this.vinBuscaResult  = null;

    const local = this.veiculos.find(
      v => v.vin.toLowerCase() === vin.toLowerCase()
    );
    if (local) {
      this.veiculoSelecionado   = local;
      this.veiculoSelecionadoId = local.id;
    }

    this.dashboardService.getVinInfos(vin).subscribe({
      next: (data) => {
        this.vinBuscaResult = data;
        this.vinInfos       = data;
        this.loadingVin     = false;
      },
      error: () => {
        this.vinNaoEncontrado = true;
        this.loadingVin       = false;
      }
    });
  }
}
