import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { AppComponent } from './app/app.component';
import { ProductsComponent } from './app/products/products.component';

// 🔹 Define tus rutas aquí
const routes: Routes = [
  { path: '', component: ProductsComponent },
];

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes) // ✅ Registramos las rutas aquí
  ]
}).catch(err => console.error(err));
