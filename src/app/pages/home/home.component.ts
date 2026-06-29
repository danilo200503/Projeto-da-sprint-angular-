import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuComponent } from '../../components/menu/menu.component';
import { BemVindoComponent } from '../../components/bem-vindo/bem-vindo.component';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-home',
  imports: [CommonModule, MenuComponent, BemVindoComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  themeService = inject(ThemeService);

  ngOnInit() {
    this.themeService.init();
  }
}
