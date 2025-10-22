import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';

export const itemsConfig: ApplicationConfig = {
  providers: [
    provideHttpClient()
  ]
};