import { Component } from '@angular/core';
import { HviColor, HviTag } from '@helsevestikt/hviktor-angular';
import { DemoPageComponent, DemoSectionComponent } from '../../../shared';

type SoknadStatus = 'godkjent' | 'venter' | 'avvist';

import { TagFargeFraVariabelExampleSource } from './code-examples/tag.farge-fra-variabel.example.source';
import { TagFargerExampleSource } from './code-examples/tag.farger.example.source';
import { TagStorrelserExampleSource } from './code-examples/tag.storrelser.example.source';
import { TagVarianterExampleSource } from './code-examples/tag.varianter.example.source';
@Component({
  selector: 'app-tag-demo',
  standalone: true,
  imports: [HviTag, DemoPageComponent, DemoSectionComponent],
  template: `
    <app-demo-page componentId="tag">
      <app-demo-section title="Varianter" [code]="varianterCode">
        <div class="flex flex-wrap gap-2">
          <hvi-tag variant="default">Default</hvi-tag>
          <hvi-tag variant="outline">Outline</hvi-tag>
        </div>
      </app-demo-section>

      <app-demo-section title="Størrelser" [code]="storrelserCode">
        <div class="flex flex-wrap gap-2">
          <hvi-tag size="sm">Small</hvi-tag>
          <hvi-tag size="md">Medium (default)</hvi-tag>
          <hvi-tag size="lg">Large</hvi-tag>
        </div>
      </app-demo-section>

      <app-demo-section title="Farger" [code]="fargerCode">
        <div class="flex flex-wrap gap-2">
          <hvi-tag>Default</hvi-tag>
          <hvi-tag color="neutral">Neutral</hvi-tag>
          <hvi-tag color="danger">Danger</hvi-tag>
          <hvi-tag color="warning">Warning</hvi-tag>
          <hvi-tag color="info">Info</hvi-tag>
          <hvi-tag color="success">Success</hvi-tag>
          <hvi-tag color="accent">Accent</hvi-tag>
          <hvi-tag color="brand1">Brand1</hvi-tag>
          <hvi-tag color="brand2">Brand2</hvi-tag>
          <hvi-tag color="brand3">Brand3</hvi-tag>
        </div>
      </app-demo-section>
      <app-demo-section
        title="Farge fra variabel"
        description="Når fargen bestemmes i koden, for eksempel ut fra en status, kan du bruke typen HviColor fra pakken. Da sjekker TypeScript at verdien er en gyldig farge, og du slipper å skrive alle fargene selv. HviMainColor (accent, brand1–3, neutral) og HviSeverityColor (info, success, warning, danger) finnes også hvis du bare vil tillate en av gruppene."
        [code]="fargeFraVariabelCode"
      >
        <div class="flex flex-wrap gap-2">
          @for (soknad of soknader; track soknad.navn) {
            <hvi-tag [color]="statusFarge(soknad.status)"
              >{{ soknad.navn }}: {{ soknad.status }}</hvi-tag
            >
          }
        </div>
      </app-demo-section>
    </app-demo-page>
  `,
})
export class TagDemoComponent {
  readonly varianterCode = TagVarianterExampleSource;
  readonly storrelserCode = TagStorrelserExampleSource;
  readonly fargerCode = TagFargerExampleSource;
  readonly fargeFraVariabelCode = TagFargeFraVariabelExampleSource;

  readonly soknader: { navn: string; status: SoknadStatus }[] = [
    { navn: 'Søknad 1', status: 'godkjent' },
    { navn: 'Søknad 2', status: 'venter' },
    { navn: 'Søknad 3', status: 'avvist' },
  ];

  statusFarge(status: SoknadStatus): HviColor {
    switch (status) {
      case 'godkjent':
        return 'success';
      case 'venter':
        return 'warning';
      case 'avvist':
        return 'danger';
    }
  }
}
