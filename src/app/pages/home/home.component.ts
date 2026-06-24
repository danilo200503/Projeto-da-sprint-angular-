import { Component } from '@angular/core';
import { MenuComponent } from '../../components/menu/menu.component';
import { BemVindoComponent } from '../../components/bem-vindo/bem-vindo.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    MenuComponent,
    BemVindoComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {}