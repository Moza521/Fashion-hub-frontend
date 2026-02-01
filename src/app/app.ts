import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Auth } from './core/services/auth/auth';
import { PopupComponent } from './shared/components/popup/popup.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PopupComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  constructor(private _authService: Auth) {}

  ngOnInit(): void {
    this._authService.checkLogin()
  }
  protected readonly title = signal('E-commerce-front');
}
