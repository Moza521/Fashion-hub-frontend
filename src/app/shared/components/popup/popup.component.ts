import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PopupService, PopupState } from '../../../core/services/popup.service';

@Component({
  selector: 'app-popup',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="state.show" class="popup-container" [ngClass]="state.type">
      <div class="popup-content">
        <div class="icon-container">
          <span *ngIf="state.type === 'success'" class="icon">Check</span>
          <span *ngIf="state.type === 'error'" class="icon">Error</span>
          <span *ngIf="state.type === 'confirm'" class="icon">?</span>
        </div>
        <div class="text-container">
          <p class="message">{{ state.message }}</p>
          <div *ngIf="state.type === 'confirm'" class="action-buttons">
            <button class="btn confirm-btn" (click)="handleConfirm(true)">Confirm</button>
            <button class="btn cancel-btn" (click)="handleConfirm(false)">Cancel</button>
          </div>
        </div>
        <button *ngIf="state.type !== 'confirm'" class="close-btn" (click)="close()">×</button>
      </div>
      <div *ngIf="state.type !== 'confirm'" class="progress-bar"></div>
    </div>
  `,
  styles: [`
    .popup-container {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 1000;
      min-width: 300px;
      max-width: 450px;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
      overflow: hidden;
      animation: slideIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      border-left: 6px solid #ccc;
    }

    .popup-container.success {
      border-left-color: #00c853;
    }

    .popup-container.error {
      border-left-color: #ff5252;
    }

    .popup-container.confirm {
      border-left-color: #2196f3;
    }

    .popup-content {
      display: flex;
      align-items: center;
      padding: 16px 20px;
      gap: 16px;
    }

    .icon-container {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border-radius: 50%;
    }

    .success .icon-container {
      background: rgba(0, 200, 83, 0.1);
      color: #00c853;
    }

    .error .icon-container {
      background: rgba(255, 82, 82, 0.1);
      color: #ff5252;
    }

    .confirm .icon-container {
      background: rgba(33, 150, 243, 0.1);
      color: #2196f3;
    }

    .text-container {
      flex-grow: 1;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .action-buttons {
      display: flex;
      gap: 8px;
    }

    .btn {
      padding: 6px 16px;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      border: none;
    }

    .confirm-btn {
      background: #2196f3;
      color: white;
    }

    .confirm-btn:hover {
      background: #1976d2;
    }

    .cancel-btn {
      background: rgba(0, 0, 0, 0.05);
      color: #666;
    }

    .cancel-btn:hover {
      background: rgba(0, 0, 0, 0.1);
    }

    .message {
      margin: 0;
      flex-grow: 1;
      font-size: 15px;
      font-weight: 500;
      color: #333;
    }

    .close-btn {
      background: transparent;
      border: none;
      font-size: 24px;
      line-height: 1;
      cursor: pointer;
      color: #999;
      transition: color 0.2s;
    }

    .close-btn:hover {
      color: #333;
    }

    .progress-bar {
      height: 3px;
      width: 100%;
      background: rgba(0,0,0,0.05);
      position: relative;
    }

    .progress-bar::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      height: 100%;
      width: 100%;
      background: currentColor;
      animation: progress 3s linear forwards;
    }

    .success .progress-bar::after { background: #00c853; }
    .error .progress-bar::after { background: #ff5252; }

    @keyframes slideIn {
      from { transform: translateX(100%) translateY(-20px); opacity: 0; }
      to { transform: translateX(0) translateY(0); opacity: 1; }
    }

    @keyframes progress {
      from { width: 100%; }
      to { width: 0%; }
    }
  `]
})
export class PopupComponent implements OnInit {
  state: PopupState = { show: false, message: '', type: 'success' };

  constructor(private _popupService: PopupService) {}

  ngOnInit() {
    this._popupService.popupState$.subscribe((state: PopupState) => {
      this.state = state;
    });
  }

  close() {
    if (this.state.type === 'confirm' && this.state.resolve) {
      this.state.resolve(false);
    }
    this._popupService.hide();
  }

  handleConfirm(value: boolean) {
    if (this.state.resolve) {
      this.state.resolve(value);
    }
    this._popupService.hide();
  }
}
