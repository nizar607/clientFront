import { Component } from '@angular/core';
import { ViewEncapsulation } from '@angular/core';
import { SharedService } from '../shared-service.service';
import { Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { UriParamService } from '../../core/services/uri-param.service';


@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrl: './main.component.css',
  encapsulation: ViewEncapsulation.None
})
export class MainComponent {

  private subscription!: Subscription;
  constructor(
    private sharedService: SharedService,
    private route: ActivatedRoute,
    private uriParamService: UriParamService
  ) {}

  ngOnInit() {
    // Ensure scroll is enabled on initialisation
    document.getElementsByTagName('body')[0].style.overflowY = 'scroll';
    
    // Initialize UriParamService with the current route parameter
    this.route.paramMap.subscribe(params => {
      const uriParam = params.get('uriParam');
      if (uriParam) {
        this.uriParamService.setUriParam(uriParam);
        console.log('UriParam set in MainComponent:', uriParam);
      }
    });
  }

  ngAfterViewInit() {
    this.subscription = this.sharedService.methodCalled$.subscribe(data => {
      this.parentMethod(data);
    });


  }

  parentMethod(data?: any) {
    console.log('Parent method called with data:', data);
    if (data == true) {
      document.getElementsByTagName('body')[0].style.overflowY = 'hidden';
    }else{
      document.getElementsByTagName('body')[0].style.overflowY ='scroll'; 
    }
  }


  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
