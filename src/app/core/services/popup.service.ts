import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface PopupState {
  show: boolean;
  message: string;
  type: 'success' | 'error' | 'confirm';
  resolve?: (value: boolean) => void;
}

@Injectable({
  providedIn: 'root',
})
export class PopupService {
  private popupState = new BehaviorSubject<PopupState>({
    show: false,
    message: '',
    type: 'success',
  });

  popupState$ = this.popupState.asObservable();

  show(message: string, type: 'success' | 'error' = 'success') {
    this.popupState.next({
      show: true,
      message,
      type,
    });

    // Auto-hide after 3 seconds for non-confirm popups
    setTimeout(() => {
      if (this.popupState.value.type !== 'confirm') {
        this.hide();
      }
    }, 3000);
  }

  confirm(message: string): Promise<boolean> {
    return new Promise((resolve) => {
      this.popupState.next({
        show: true,
        message,
        type: 'confirm',
        resolve,
      });
    });
  }

  hide() {
    this.popupState.next({
      ...this.popupState.value,
      show: false,
    });
  }
}
