// Auto-generated - do not edit manually
export const BadgeFargeFraVariabelExampleSource = `import { Component } from '@angular/core';
import { HviBadge, HviColor } from '@helsevestikt/hviktor-angular';

@Component({
  selector: 'app-badge-farge-fra-variabel-example',
  standalone: true,
  imports: [HviBadge],
  template: \`
    <div class="flex flex-wrap items-center gap-4" role="group">
      @for (innboks of innbokser; track innboks.navn) {
        <span class="flex items-center gap-2">
          {{ innboks.navn }}
          <hvi-badge [color]="antallFarge(innboks.antall)" count="{{ innboks.antall }}"></hvi-badge>
        </span>
      }
    </div>
  \`,
})
export class BadgeFargeFraVariabelExampleComponent {
  readonly innbokser = [
    { navn: 'Meldinger', antall: 12 },
    { navn: 'Oppgaver', antall: 3 },
    { navn: 'Arkiv', antall: 0 },
  ];

  antallFarge(antall: number): HviColor {
    if (antall > 9) return 'danger';
    if (antall > 0) return 'warning';
    return 'neutral';
  }
}
`;
