import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../../core/services/auth/auth';
import { ICategory } from '../../../core/models/category.model';
import { CategoryService } from '../../../core/services/category/category.service';
import { GuestService } from '../../../core/services/guest/guest.service';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';
import { Location } from '@angular/common';
import { PopupService } from '../../../core/services/popup.service';
import { CartService } from '../../../core/services/cart/cart.service';
import { ICart } from '../../../core/models/cart.model';
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  constructor(
    private _authService: Auth,
    private _categoryService: CategoryService,
    private _guestService: GuestService,
    private _router: Router,
    private _location: Location,
    private _popupService: PopupService,
    private _cartService: CartService,
  ) {
    this.searchSubject.pipe(debounceTime(500), distinctUntilChanged()).subscribe((searchTerm) => {
      this.executeSearch(searchTerm);
    });
  }
  myCategory!: ICategory[];
  name = '';
  id = '';
  guestId = '';
  cartDate!: ICart;

  ngOnInit(): void {
    this.guestId = this._guestService.getOrCreateGuestId();

    this._authService.loginData().subscribe((data) => {
      if (data) {
        this.name = data?.name;
        this.id = data._id;
      } else {
        this.name = '';
      }
      this._categoryService.getCategory().subscribe({
        next: (res) => {
          this.myCategory = res.data;
        },
        error: () => this._popupService.show('Error loading categories', 'error'),
      });
      this._cartService.getCart().subscribe((res) => {
        if (res) {
          this.cartDate = res;
        }
      });
    });
  }

  logout() {
    this._authService.logout();
  }

  private searchSubject = new Subject<string>();

  onSearch(value: string) {
    this.searchSubject.next(value);
  }

  executeSearch(term: string) {
    if (term.trim()) {
      this._router.navigate(['/search'], { queryParams: { name: term.trim() } });
    } else {
      this._location.back();
    }
  }
}
