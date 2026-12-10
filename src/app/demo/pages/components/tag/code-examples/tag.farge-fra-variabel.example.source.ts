// Auto-generated - do not edit manually
export const TagFargeFraVariabelExampleSource = `import { Component } from '@angular/core';
import { HviColor, HviTag } from '@helsevestikt/hviktor-angular';

type SoknadStatus = 'godkjent' | 'venter' | 'avvist';

@Component({
  selector: 'app-tag-farge-fra-variabel-example',
  standalone: true,
  imports: [HviTag],
  template: \`
    <div class="flex flex-wrap gap-2">
      @for (soknad of soknader; track soknad.navn) {
        <hvi-tag [color]="statusFarge(soknad.status)"
          >{{ soknad.navn }}: {{ soknad.status }}</hvi-tag
        >
      }
    </div>
  \`,
})
export class TagFargeFraVariabelExampleComponent {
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
`;
