import { platformBrowser } from '@angular/platform-browser';
import { AppModule } from './app/app-module';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';


// ✅ Register all community modules
ModuleRegistry.registerModules([AllCommunityModule]);

platformBrowser().bootstrapModule(AppModule, {
  ngZoneEventCoalescing: true,
})
  .catch(err => console.error(err));
