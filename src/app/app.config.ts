import {
  ApplicationConfig,
  importProvidersFrom,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import {
  CreditCard,
  File,
  FileChartColumnIncreasing,
  LucideAngularModule,
  User,
  Users,
  UserStar,
  MonitorCog,
  LogOut,
  Eye,
} from 'lucide-angular';

import { MatTooltipModule } from '@angular/material/tooltip';
import { firstValueFrom } from 'rxjs';
import { routes } from './app.routes';
import { AuthService } from './services/auth.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    importProvidersFrom(
      LucideAngularModule.pick({
        User,
        UserStar,
        Users,
        File,
        FileChartColumnIncreasing,
        CreditCard,
        MonitorCog,
        LogOut,
        Eye,
      }),
      MatTooltipModule,
    ),
    provideAppInitializer(() => {
      const initializerFn = (authService = inject(AuthService)) =>
        firstValueFrom(authService.initData());
      return initializerFn();
    }),
  ],
};
