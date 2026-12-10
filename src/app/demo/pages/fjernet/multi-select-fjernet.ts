import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HviAlert, HviHeading, HviLink, HviParagraph } from '@helsevestikt/hviktor-angular';
import hljs from 'highlight.js/lib/core';
import typescript from 'highlight.js/lib/languages/typescript';
import xml from 'highlight.js/lib/languages/xml';
import { PageTocComponent, TocItem } from '../../shared/page-toc';

hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('xml', xml);

function highlight(code: string, language: string): string {
  return hljs.highlight(code, { language }).value;
}

const TABELL_FOR = `<td>
  <hvi-multi-select
    [options]="avdelingOptions"
    placeholder="Alle"
    aria-label="Filtrer på avdeling"
    [value]="table.getColumnFilterValue('avdeling')"
    (selectionChange)="table.setColumnFilter('avdeling', $event)"
  />
</td>`;

const TABELL_ETTER_HTML = `<!-- Over tabellen, ikke i tabellhodet -->
<hvi-suggestion-multiple
  label="Avdeling"
  [suggestions]="avdelinger"
  [value]="valgte(table, 'avdeling')"
  (valueChange)="table.setColumnFilter('avdeling', $event)"
/>`;

const TABELL_ETTER_TS = `const INGEN_VALGT: string[] = [];

valgte(table: HviTable<any>, felt: string): string[] {
  return table.getColumnFilterValue<string[]>(felt) ?? INGEN_VALGT;
}`;

const SKJEMA_FOR = `<hvi-multi-select
  [options]="kommuner"
  [formControl]="kommunerCtrl"
  placeholder="Velg kommuner..."
/>`;

const SKJEMA_ETTER = `<hvi-suggestion-multiple
  label="Kommuner"
  [suggestions]="kommuner"
  optionLabel="label"
  dataKey="value"
  [formControl]="kommunerCtrl"
/>`;

@Component({
  selector: 'app-multi-select-fjernet-page',
  imports: [HviAlert, HviHeading, HviLink, HviParagraph, PageTocComponent, RouterLink],
  template: `
    <div class="xl:flex xl:gap-8">
      <article class="min-w-0 flex-1">
        <header class="mb-8">
          <h1 hviHeading size="xl">MultiSelect er fjernet</h1>
          <hvi-alert color="warning" class="mt-4 max-w-2xl">
            <p hviParagraph>
              <code>HviMultiSelect</code> og <code>HviMultiSelectOption</code> er fjernet i 0.6.0.
              Bruk <a hviLink routerLink="/komponenter/suggestion">hvi-suggestion-multiple</a> i
              stedet, eller avkrysningsbokser i en dialog.
            </p>
          </hvi-alert>
          <p hviParagraph class="mt-4 max-w-2xl">
            MultiSelect ble laget for kolonnefiltrering i tabeller. Den overlappet med Suggestion,
            som allerede har søk og flervalg, og den hadde visuelle feil. Tabellen eier
            filtertilstanden selv gjennom <code>setColumnFilter()</code> og
            <code>getColumnFilterValue()</code>, så du kan bruke den kontrollen som passer.
            Eksemplene står under
            <a hviLink routerLink="/komponenter/table" fragment="kolonnefiltrering"
              >kolonnefiltrering i tabell-demoen</a
            >.
          </p>
        </header>

        <section class="mb-12" aria-labelledby="velg-losning">
          <h2 hviHeading size="md" id="velg-losning" class="mb-3 scroll-mt-24">Velg løsning</h2>
          <ul class="max-w-2xl list-disc space-y-2 pl-6">
            <li>
              <strong>Suggestion i en filterlinje over tabellen</strong> passer når en kolonne har
              mange alternativer som brukeren vil søke i. Valgte filtre vises som chips.
            </li>
            <li>
              <strong>Avkrysningsbokser i en dialog</strong> passer når tabellen har mange
              filtrerbare kolonner, eller skal brukes på små skjermer.
            </li>
          </ul>
          <p hviParagraph class="mt-3 max-w-2xl">
            Legg ikke Suggestion i tabellhodet. Chipsene bryter over flere linjer i smale celler og
            gjør hodet høyt. Med filtrene utenfor tabellen kan du også pakke tabellen inn i
            <code>hviTableScroll</code>.
          </p>
        </section>

        <section class="mb-12" aria-labelledby="tabellfilter">
          <h2 hviHeading size="md" id="tabellfilter" class="mb-3 scroll-mt-24">
            Kolonnefilter i tabell
          </h2>
          <h3 hviHeading size="xs" class="mb-2">Før</h3>
          <pre
            class="m-0 overflow-x-auto"
          ><code class="hljs block whitespace-pre!" [innerHTML]="tabellForHtml"></code></pre>
          <h3 hviHeading size="xs" class="mt-6 mb-2">Etter</h3>
          <pre
            class="m-0 overflow-x-auto"
          ><code class="hljs block whitespace-pre!" [innerHTML]="tabellEtterHtml"></code></pre>
          <pre
            class="mt-2 overflow-x-auto"
          ><code class="hljs block whitespace-pre!" [innerHTML]="tabellEtterTs"></code></pre>
          <p hviParagraph class="mt-3 max-w-2xl">
            Når kolonnen ikke har filter, returnerer <code>getColumnFilterValue()</code>
            <code>undefined</code>. Hjelpemetoden gjør det om til en tom liste. Bruk den samme tomme
            lista hver gang, ikke <code>?? []</code> i malen, ellers får feltet en ny verdi ved hver
            endringsdeteksjon.
          </p>
        </section>

        <section class="mb-12" aria-labelledby="skjema">
          <h2 hviHeading size="md" id="skjema" class="mb-3 scroll-mt-24">I skjema</h2>
          <h3 hviHeading size="xs" class="mb-2">Før</h3>
          <pre
            class="m-0 overflow-x-auto"
          ><code class="hljs block whitespace-pre!" [innerHTML]="skjemaForHtml"></code></pre>
          <h3 hviHeading size="xs" class="mt-6 mb-2">Etter</h3>
          <pre
            class="m-0 overflow-x-auto"
          ><code class="hljs block whitespace-pre!" [innerHTML]="skjemaEtterHtml"></code></pre>
          <p hviParagraph class="mt-3 max-w-2xl">
            Merk at verdien endrer type. MultiSelect ga en liste med <code>value</code>-strenger.
            Med objekter som alternativer gir Suggestion en liste med objekter. Er
            <code>label</code> og <code>value</code> like, kan du i stedet sende inn en liste med
            strenger og la være å sette <code>optionLabel</code> og <code>dataKey</code>. Da er
            verdien en <code>string[]</code> som før.
          </p>
        </section>

        <section class="mb-12" aria-labelledby="inputs">
          <h2 hviHeading size="md" id="inputs" class="mb-3 scroll-mt-24">Inputs og outputs</h2>
          <ul class="max-w-2xl list-disc space-y-2 pl-6">
            <li>
              <code>options</code> blir <code>suggestions</code>. Med objekter setter du
              <code>optionLabel="label"</code> og <code>dataKey="value"</code>.
            </li>
            <li><code>selectionChange</code> blir <code>valueChange</code>.</li>
            <li>
              <code>value</code> virker som før, og kan også bindes toveis med
              <code>[(value)]</code>. <code>formControl</code> og <code>ngModel</code> virker som
              før.
            </li>
            <li><code>placeholder</code> og <code>disabled</code> virker som før.</li>
            <li><code>searchPlaceholder</code> finnes ikke. Feltet er selv søkefeltet.</li>
            <li>
              <code>aria-label</code> blir <code>label</code> (synlig) eller <code>ariaLabel</code>.
              Attributtet <code>aria-label</code> på elementet blir ikke brukt av Suggestion.
            </li>
            <li><code>size</code> blir attributtet <code>data-size</code>.</li>
            <li>
              <code>aria-controls</code> kan fjernes. Statusteksten «Viser X av Y rader» med
              <code>aria-live</code> forteller at tabellen er oppdatert.
            </li>
          </ul>
        </section>
      </article>

      <app-page-toc [items]="toc" />
    </div>
  `,
})
export class MultiSelectFjernetPage {
  protected readonly tabellForHtml = highlight(TABELL_FOR, 'xml');
  protected readonly tabellEtterHtml = highlight(TABELL_ETTER_HTML, 'xml');
  protected readonly tabellEtterTs = highlight(TABELL_ETTER_TS, 'typescript');
  protected readonly skjemaForHtml = highlight(SKJEMA_FOR, 'xml');
  protected readonly skjemaEtterHtml = highlight(SKJEMA_ETTER, 'xml');

  protected readonly toc: TocItem[] = [
    { id: 'velg-losning', title: 'Velg løsning' },
    { id: 'tabellfilter', title: 'Kolonnefilter i tabell' },
    { id: 'skjema', title: 'I skjema' },
    { id: 'inputs', title: 'Inputs og outputs' },
  ];
}
