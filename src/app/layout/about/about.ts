import { Component, OnInit } from '@angular/core';
import { IAbout } from '../../core/models/about.model';
import { AboutService } from '../../core/services/about/about.service';
import { Environment } from '../../../environment/environment';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {
  staticURl = Environment.STATIC_URL;
  aboutData!: IAbout[];
  constructor(private _aboutService: AboutService) {}

  ngOnInit() {
    this._aboutService.getAbout().subscribe((res) => {
      if (res) {
        this.aboutData = res.data;
      }
    });
  }
}
