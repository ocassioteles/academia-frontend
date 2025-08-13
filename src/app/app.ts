import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { AppComponent } from './app.component';

export const App = {
  component: AppComponent,
  providers: [provideRouter(routes)],
};
