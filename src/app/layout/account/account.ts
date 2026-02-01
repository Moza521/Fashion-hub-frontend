import { Component } from '@angular/core';
import { AccountAside } from "./account-aside/account-aside";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-account',
  imports: [AccountAside, RouterOutlet],
  templateUrl: './account.html',
  styleUrl: './account.css',
})
export class Account {

}
