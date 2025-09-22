import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';


import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { tokenInterceptor } from './interceptors/token.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes), 
    provideHttpClient(withInterceptors([tokenInterceptor])),
    provideToastr({
      timeOut: 2000,
      positionClass: 'toast-bottom-center',
      progressBar:true,
      closeButton:true,
        toastClass: "custom-toast ngx-toastr",
      preventDuplicates: true
    }),
    provideAnimations()
    
  ]
};
