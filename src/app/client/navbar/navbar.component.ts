import { Component } from '@angular/core';
import { SharedService } from '../shared-service.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { fetchfavoriteDataByUser } from 'src/app/store/Favorite/favorite.action';
import { selectFavoriteCount } from 'src/app/store/Favorite/favorite-selector';
import * as CartActions from 'src/app/store/Cart/cart.action';
import { selectCartItemsCount } from 'src/app/store/Cart/cart.selector';
import { TokenStorageService } from 'src/app/core/services/token-storage.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  favoriteItemCount: number = 0;
  cartItemCount: number = 0;
  showAuthModal: boolean = false;
  website: string = '';


  constructor(
    private sharedService: SharedService,
    private router: Router,
    private store: Store,
    private tokenStorage: TokenStorageService,
    private route: ActivatedRoute,
  ) { }

  ngOnInit() {
    this.loadFavoriteItems();
    this.loadCartItems();
    this.website = this.route.snapshot.paramMap.get('uriParam') || '';
  }


  loadFavoriteItems() {
    if (this.tokenStorage.isConnected()) {
      this.store.dispatch(fetchfavoriteDataByUser());
      this.store.select(selectFavoriteCount).subscribe((count) => {
        this.favoriteItemCount = count;
        console.log("favorite items count", this.favoriteItemCount);
      });
    } else {
      this.favoriteItemCount = 0;
    }
  }

  loadCartItems() {
    if (this.tokenStorage.isConnected()) {
      this.store.dispatch(CartActions.getCart());
      this.store.select(selectCartItemsCount).subscribe((count) => {
        this.cartItemCount = count;
        console.log("cart items count", this.cartItemCount);
      });
    } else {
      this.cartItemCount = 0;
    }
  }









  navigateToHome() {
    this.callParentMethod();
    this.router.navigate(['/client']);
  }



  callParentMethod() {
    this.sharedService.disableScroll(false);
  }

  onProfileClick() {
    if (this.tokenStorage.isConnected()) {
      // User is connected, navigate to profile
      this.router.navigate([`${this.website}/profile`]);
    } else {
      // User is not connected, show auth modal
      this.showAuthModal = true;
    }
  }

  onCartClick() {
    if (this.tokenStorage.isConnected()) {
      // User is connected, navigate to basket
      this.router.navigate([`${this.website}/basket`]);
    } else {
      // User is not connected, show auth modal
      this.showAuthModal = true;
    }
  }

  onFavoritesClick() {
    if (this.tokenStorage.isConnected()) {
      // User is connected, navigate to favorites
      this.router.navigate([`${this.website}/favorites`]);
    } else {
      // User is not connected, show auth modal
      this.showAuthModal = true;
    }
  }

  onAuthModalClose() {
    this.showAuthModal = false;
  }

  onAuthSuccess() {
    this.showAuthModal = false;
    // Reload favorite and cart items after successful authentication
    this.loadFavoriteItems();
    this.loadCartItems();
  }

 onConnectClick() {
    this.showAuthModal = true;
  }

  onLogoutClick() {
    // Clear localStorage
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    localStorage.removeItem('user_permissions');
    localStorage.setItem('isLoggedIn', 'false');
    localStorage.setItem('isAdmin', 'false');
    localStorage.setItem('isClient', 'false');
    localStorage.setItem('isEmployee', 'false');
    
    // Reset counts
    this.favoriteItemCount = 0;
    this.cartItemCount = 0;
    
    // Navigate to home
    this.router.navigate([`${this.website}`]);
  }

  isUserConnected(): boolean {
    return this.tokenStorage.isConnected();
  }

}
