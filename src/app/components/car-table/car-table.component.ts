import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-car-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './car-table.component.html',
  styleUrl: './car-table.component.css'
})
export class CarTableComponent {
  @Input() vin             = '';
  @Input() odometro        = 0;
  @Input() nivelCombustivel = 0;  
  @Input() status          = '';
  @Input() lat             = 0;
  @Input() long            = 0;

  isOnline(): boolean { return this.status === 'on'; }
  statusLabel(): string { return this.status === 'on' ? 'ONLINE' : 'OFFLINE'; }
}
