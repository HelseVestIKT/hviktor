// Auto-generated - do not edit manually
export const TableKomplettEksempelExampleSource = `import { Component, signal } from '@angular/core';
import {
  HviButton,
  HviInput,
  HviLabel,
  HviPagination,
  HviSearch,
  HviSearchClear,
  HviSortableColumn,
  HviSuggestionMultiple,
  HviTable,
} from '@helsevestikt/hviktor-angular';
import { HviIconChevronDown, HviIconChevronRight } from '@helsevestikt/hviktor-icons';

/** Samme tomme liste hver gang, så Suggestion ikke får en ny verdi ved hver endringsdeteksjon. */
const INGEN_VALGT: string[] = [];

@Component({
  selector: 'app-table-komplett-eksempel-example',
  standalone: true,
  imports: [
    HviButton,
    HviIconChevronDown,
    HviIconChevronRight,
    HviInput,
    HviLabel,
    HviPagination,
    HviSearch,
    HviSearchClear,
    HviSortableColumn,
    HviSuggestionMultiple,
    HviTable,
  ],
  template: \`
    <form
      class="mb-1"
      role="search"
      aria-label="Søk i komplett tabell"
      (submit)="$event.preventDefault()"
      aria-controls="komplett-tabell"
    >
      <label hviLabel for="komplett-sok">Søk</label>
      <p class="ds-paragraph" id="komplett-sok-beskrivelse">
        Søk etter navn, e-post, avdeling eller stilling
      </p>
      <hvi-search>
        <input
          hviInput
          id="komplett-sok"
          type="search"
          placeholder=" "
          enterkeyhint="search"
          aria-describedby="komplett-sok-beskrivelse"
          (input)="fullTable.filterGlobal($any($event.target).value)"
        />
        <button hviSearchClear type="reset" aria-label="Tøm søk"></button>
      </hvi-search>
    </form>
    <div class="mt-4 grid items-end gap-x-4 sm:grid-cols-3">
      <hvi-suggestion-multiple
        label="Navn"
        placeholder="Alle"
        [suggestions]="navn"
        [value]="valgte(fullTable, 'navn')"
        (valueChange)="fullTable.setColumnFilter('navn', $event)"
      />
      <hvi-suggestion-multiple
        label="Avdeling"
        placeholder="Alle"
        [suggestions]="avdelinger"
        [value]="valgte(fullTable, 'avdeling')"
        (valueChange)="fullTable.setColumnFilter('avdeling', $event)"
      />
      <hvi-suggestion-multiple
        label="Stilling"
        placeholder="Alle"
        [suggestions]="stillinger"
        [value]="valgte(fullTable, 'stilling')"
        (valueChange)="fullTable.setColumnFilter('stilling', $event)"
      />
    </div>
    <p class="ds-paragraph mb-3" role="status" aria-live="polite" aria-atomic="true">
      Viser {{ fullTable.totalFilteredRecords() }} av {{ fullTable.totalRecords() }} rader
    </p>
    <table
      hviTable
      id="komplett-tabell"
      [value]="data"
      [columns]="['navn', 'epost', 'avdeling', 'stilling']"
      [globalFilterFields]="['navn', 'epost', 'avdeling', 'stilling']"
      paginator
      [rows]="rowsPerPage()"
      zebra
      hover
      border
      stickyHeader
      #fullTable="hviTable"
    >
      <caption>
        Ansattoversikt
      </caption>
      <thead>
        <tr>
          <th scope="col" style="width: 3rem"><span class="sr-only">Utvid</span></th>
          <th hviSortableColumn="navn" scope="col">
            <button type="button" [attr.aria-label]="getSortLabel(fullTable, 'navn', 'Navn')">
              Navn
            </button>
          </th>
          <th hviSortableColumn="avdeling" scope="col">
            <button
              type="button"
              [attr.aria-label]="getSortLabel(fullTable, 'avdeling', 'Avdeling')"
            >
              Avdeling
            </button>
          </th>
          <th hviSortableColumn="stilling" scope="col">
            <button
              type="button"
              [attr.aria-label]="getSortLabel(fullTable, 'stilling', 'Stilling')"
            >
              Stilling
            </button>
          </th>
        </tr>
      </thead>
      <tbody>
        @for (person of fullTable.paginatedValue(); track person.id) {
          <tr>
            <td>
              <button
                hviButton
                variant="tertiary"
                (click)="fullTable.toggleExpanded(person)"
                [attr.aria-expanded]="fullTable.isExpanded(person)"
                [attr.aria-controls]="'komplett-detalj-' + person.id"
                [ariaLabel]="
                  fullTable.isExpanded(person)
                    ? 'Skjul detaljer om ' + person.navn
                    : 'Vis detaljer om ' + person.navn
                "
              >
                @if (fullTable.isExpanded(person)) {
                  <hvi-icon-chevron-down />
                } @else {
                  <hvi-icon-chevron-right />
                }
              </button>
            </td>
            <td>{{ person.navn }}</td>
            <td>{{ person.avdeling }}</td>
            <td>{{ person.stilling }}</td>
          </tr>
          @if (fullTable.isExpanded(person)) {
            <tr [id]="'komplett-detalj-' + person.id">
              <td colspan="4">
                <div class="flex gap-8 py-2 pl-12">
                  <dl>
                    <dt>E-post</dt>
                    <dd>{{ person.epost }}</dd>
                  </dl>
                  <dl>
                    <dt>Telefon</dt>
                    <dd>{{ person.telefon }}</dd>
                  </dl>
                </div>
              </td>
            </tr>
          }
        } @empty {
          <tr>
            <td colspan="4">Ingen treff</td>
          </tr>
        }
      </tbody>
    </table>
    <div class="mt-4 flex items-center justify-end">
      <hvi-pagination
        aria-label="Sidenavigering for tabell"
        aria-controls="komplett-tabell"
        [totalItems]="fullTable.totalFilteredRecords()"
        [pageSize]="rowsPerPage()"
        [currentPage]="fullTable.currentPage()"
        (currentPageChange)="fullTable.goToPage($event)"
      />
    </div>
  \`,
})
export class TableKomplettEksempelExampleComponent {
  data = [
    {
      id: 1,
      navn: 'Ola Nordmann',
      epost: 'ola@helse-vest.no',
      avdeling: 'IT',
      telefon: '991 12 345',
      stilling: 'Utvikler',
    },
    {
      id: 2,
      navn: 'Kari Hansen',
      epost: 'kari@helse-vest.no',
      avdeling: 'HR',
      telefon: '992 23 456',
      stilling: 'Rådgiver',
    },
    {
      id: 3,
      navn: 'Per Olsen',
      epost: 'per@helse-vest.no',
      avdeling: 'IT',
      telefon: '993 34 567',
      stilling: 'Teamleder',
    },
    {
      id: 4,
      navn: 'Lise Johansen',
      epost: 'lise@helse-vest.no',
      avdeling: 'Økonomi',
      telefon: '994 45 678',
      stilling: 'Controller',
    },
    {
      id: 5,
      navn: 'Erik Berg',
      epost: 'erik@helse-vest.no',
      avdeling: 'IT',
      telefon: '995 56 789',
      stilling: 'Arkitekt',
    },
    {
      id: 6,
      navn: 'Anna Lie',
      epost: 'anna@helse-vest.no',
      avdeling: 'HR',
      telefon: '996 67 890',
      stilling: 'Leder',
    },
    {
      id: 7,
      navn: 'Jonas Vik',
      epost: 'jonas@helse-vest.no',
      avdeling: 'Økonomi',
      telefon: '997 78 901',
      stilling: 'Analytiker',
    },
    {
      id: 8,
      navn: 'Maria Dahl',
      epost: 'maria@helse-vest.no',
      avdeling: 'IT',
      telefon: '998 89 012',
      stilling: 'Tester',
    },
    {
      id: 9,
      navn: 'Thomas Strand',
      epost: 'thomas@helse-vest.no',
      avdeling: 'Ledelse',
      telefon: '999 90 123',
      stilling: 'Direktør',
    },
    {
      id: 10,
      navn: 'Ingrid Moe',
      epost: 'ingrid@helse-vest.no',
      avdeling: 'IT',
      telefon: '990 01 234',
      stilling: 'Designer',
    },
    {
      id: 11,
      navn: 'Bjørn Haugen',
      epost: 'bjorn@helse-vest.no',
      avdeling: 'Økonomi',
      telefon: '991 11 111',
      stilling: 'Revisor',
    },
    {
      id: 12,
      navn: 'Silje Aas',
      epost: 'silje@helse-vest.no',
      avdeling: 'HR',
      telefon: '992 22 222',
      stilling: 'Rekrutterer',
    },
  ];
  avdelinger = ['IT', 'HR', 'Økonomi', 'Ledelse'];
  stillinger = [
    'Utvikler',
    'Rådgiver',
    'Teamleder',
    'Controller',
    'Arkitekt',
    'Leder',
    'Analytiker',
    'Tester',
    'Direktør',
    'Designer',
    'Revisor',
    'Rekrutterer',
  ];

  navn = this.data.map((p) => p.navn);

  rowsPerPage = signal(5);

  /** Om en verdi er valgt i filteret for en kolonne */
  /** Valgte verdier for en kolonne. Bruker samme tomme liste når kolonnen ikke har filter. */
  valgte(table: HviTable<any>, felt: string): string[] {
    return table.getColumnFilterValue<string[]>(felt) ?? INGEN_VALGT;
  }

  getSortLabel(table: HviTable<any>, field: string, heading: string): string {
    const dir = table.getSortDirection(field);
    if (dir === 'ascending') return \`Sorter etter \${heading} (synkende)\`;
    if (dir === 'descending') return \`Fjern sortering for \${heading}\`;
    return \`Sorter etter \${heading} (stigende)\`;
  }
}
`;
