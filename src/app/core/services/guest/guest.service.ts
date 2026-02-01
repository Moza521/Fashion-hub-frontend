import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GuestService {
  getOrCreateGuestId(): string {
    let guestId = localStorage.getItem('guestId');

    if (!guestId) {
      guestId = this.generateId();
      localStorage.setItem('guestId', guestId);
    }

    return guestId;
  }

  private generateId(): string {
    return 'guest-' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
  }
}
