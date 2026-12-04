import { Component, signal } from '@angular/core';
import { HviButton, HviTab, HviTabPanel, HviTabs } from '@helsevestikt/hviktor-angular';

/**
 * Hele hviktor-angular ligger i én fesm-fil, så bygget feiler hvis noen komponent bruker
 * API-er som ikke finnes i Angular 17.3 – også de som ikke er importert her.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HviButton, HviTabs, HviTab, HviTabPanel],
  template: `
    <hvi-tabs [(value)]="currentTab">
      <hvi-tab value="tab1">Tab 1</hvi-tab>
      <hvi-tab value="tab2">Tab 2</hvi-tab>
      <hvi-tab-panel value="tab1">
        <button hviButton type="button" (click)="currentTab.set('tab2')">Gå til tab 2</button>
      </hvi-tab-panel>
      <hvi-tab-panel value="tab2">Innhold 2</hvi-tab-panel>
    </hvi-tabs>
  `,
})
export class AppComponent {
  readonly currentTab = signal<string | undefined>('tab1');
}
