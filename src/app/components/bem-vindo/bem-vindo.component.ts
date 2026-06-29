import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bem-vindo',
  imports: [CommonModule],
  templateUrl: './bem-vindo.component.html',
  styleUrl: './bem-vindo.component.css'
})
export class BemVindoComponent implements OnInit {
  email: string = '';

  ngOnInit() {
    this.email = sessionStorage.getItem('email') || '';
  }
}
