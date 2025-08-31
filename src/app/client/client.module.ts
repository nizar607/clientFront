import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ClientRoutingModule } from './client-routing.module';
import { MainComponent } from './main/main.component';
import { HomepageComponent } from './homepage/homepage.component';
import { HomepageV3Component } from './homepage-v3/homepage-v3.component';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';
import { Room3dComponent } from './room3d/room3d.component';
import { ArticlesComponent } from './articles/articles.component';
import { MatSliderModule } from '@angular/material/slider';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { BasketComponent } from './basket/basket.component';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { AboutComponent } from './about/about.component';
import { FavoritesComponent } from './favorites/favorites.component';
import { ProfileComponent } from './profile/profile.component';
import { ExperienceComponent } from './experience/experience.component';
import { HomepageV2Component } from './homepage-v2/homepage-v2.component';
import { CheckoutPopupComponent } from './checkout-popup/checkout-popup.component';
import { ClientLoadingComponent } from './loading/loading.component';

import { DropzoneModule } from 'ngx-dropzone-wrapper';
import { ImageCropperComponent } from 'ngx-image-cropper';
import { SharedModule } from '../shared/shared.module';
import { AuthModalComponent } from '../shared/auth-modal/auth-modal.component';


@NgModule({
  declarations: [
    NavbarComponent,
    FooterComponent,
    HomepageComponent,
    HomepageV3Component,
    MainComponent,
    Room3dComponent,
    ArticlesComponent,
    BasketComponent,
    ProductDetailsComponent,
    AboutComponent,
    FavoritesComponent,
    ProfileComponent,
    ExperienceComponent,
    HomepageV2Component,
    CheckoutPopupComponent,
    ClientLoadingComponent,
    AuthModalComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    ClientRoutingModule,
    MatSliderModule,
    MatCheckboxModule,
    MatIconModule,
    MatFormFieldModule,


    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    DropzoneModule,
    ImageCropperComponent
  ],
  providers: [
    // { provide: HTTP_INTERCEPTORS, useClass: LoadingInterceptor, multi: true }
  ],
})
export class ClientModule { }
