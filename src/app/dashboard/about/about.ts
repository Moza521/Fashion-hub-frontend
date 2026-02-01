import { Component, OnInit } from '@angular/core';
import { IAbout } from '../../core/models/about.model';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PopupService } from '../../core/services/popup.service';
import { Router } from '@angular/router';
import { AboutService } from '../../core/services/about/about.service';
import { Environment } from '../../../environment/environment';

@Component({
  selector: 'app-about',
  imports: [ReactiveFormsModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {
  staticURL = Environment.STATIC_URL;
  aboutData!: IAbout[];
  imagePreview: string | null = null;
  selectedFile: File | null = null;

  myForm = new FormGroup({
    title: new FormControl('', [Validators.required]),
    description: new FormControl(''),
  });

  constructor(
    private _aboutService: AboutService,
    private _router: Router,
    private _popupService: PopupService,
  ) {}

  ngOnInit() {
    this._aboutService.getAbout().subscribe((res) => {
      if (res) {
        this.aboutData = res.data;
        this.myForm.patchValue({
          title: res.data[0].title,
          description: res.data[0].description,
        });
      }
    });
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;

      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  async onSaveUpdate() {
    if (this.myForm.valid) {
      const confirm = await this._popupService.confirm('Are you sure you want to save changes?');
      if (!confirm) return;

      const updatedAbout = { ...this.aboutData, ...this.myForm.value };

      this._aboutService.editAbout(this.aboutData[0]._id, updatedAbout).subscribe({
        next: () => {
          if (this.selectedFile) {
            this.uploadImageOnly();
          } else {
            this._popupService.show('Updated successfully', 'success');
          }
        },
      });
    }
  }

  uploadImageOnly() {
    const fd = new FormData();
    fd.append('image', this.selectedFile!);

    this._aboutService.editAboutImage(this.aboutData[0]._id, fd).subscribe({
      next: () => {
        this._popupService.show('About updated successfully', 'success');
        this._router.navigate(['/dashboard']);
      },
      error: (err) => this._popupService.show('Error uploading image', 'error'),
    });
  }
}
