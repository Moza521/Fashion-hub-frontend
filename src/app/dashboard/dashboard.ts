import { Component } from '@angular/core';
import { Header } from './shared/header/header';
import { Aside } from './shared/aside/aside';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [Header, Aside, RouterOutlet],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

}
