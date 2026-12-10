# Changelog

Alle vesentlige endringer i `@helsevestikt/hviktor-angular` og `@helsevestikt/hviktor-icons` dokumenteres her. Fra og med 0.4.0 har pakkene alltid samme versjon.

Formatet følger [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) og prosjektet bruker [Semantic Versioning](https://semver.org/).

## [0.6.0] – 2026-12-10

### @helsevestikt/hviktor-angular

#### Added

- Fargetyper: `HviColor`, `HviMainColor` og `HviSeverityColor` eksporteres fra pakken. `HviMainColor` er temafargene (`accent`, `brand1`, `brand2`, `brand3`, `neutral`), `HviSeverityColor` er statusfargene (`info`, `success`, `warning`, `danger`), og `HviColor` er begge. Bruk dem når fargen ligger i en variabel, slik at den kan sendes til `color` uten å skrive unionen på nytt:

  ```ts
  import { HviColor } from '@helsevestikt/hviktor-angular';

  tagColor: HviColor = this.harFeil ? 'danger' : 'success';
  ```

  Tag og Badge bruker `HviColor` på `color`. Lovlige verdier er de samme som før. ([#439](https://github.com/HelseVestIKT/hviktor/issues/439))

- FileUpload: Ny input `dropzoneActiveText` for teksten i slippområdet mens brukeren drar filer over det.

#### Changed

- Oppdatert `@digdir/designsystemet-css`, `-types` og `-web` til 1.25.0:
  - I størrelsesmodusen Large er `--ds-size-3`, `-6`, `-9`, `-12`, `-15`, `-18` og `-30` 1px større, slik de er ment å være. En avrundingsfeil gjorde dem 1px for små.
  - Suggestion: Avstanden mellom feltet og chipsene er `--ds-size-2`.
  - Popover og Dropdown vises ikke lenger et øyeblikk øverst til venstre før de får riktig plass.
  - Tooltip flytter seg når teksten endres.
  - Skrivebeskyttede felt tar ikke imot innhold som slippes på dem.
- FileUpload: Standardtekstene i slippområdet er endret. Teksten er «Dra filen hit» («Dra filene hit» med `multiple`) og endres til «Slipp filen her» («Slipp filene her») når en fil dras over området. Før var den «Slipp fil her» og «Slipp for å legge til».
- FileUpload: Knappen for å fjerne en fil viser teksten «Fjern» ved siden av ikonet.
- Tabell-demoen: Kolonnefiltrering og Komplett eksempel bruker `hvi-suggestion-multiple` i en filterlinje over tabellen.

#### Fixed

- FileUpload: Dra-og-slipp-teksten er ikke lenger koblet til filvelgeren med `aria-describedby`, fordi den ikke er relevant for skjermleser- og tastaturbrukere. `description` og `dropzoneDescription` leses opp som før.

#### Removed

- **Breaking:** MultiSelect (`hvi-multi-select`, `HviMultiSelect`, `HviMultiSelectOption`) er fjernet. Den ble laget for kolonnefiltrering i tabeller, men overlappet med Suggestion og hadde visuelle feil. Bruk `hvi-suggestion-multiple` i en filterlinje over tabellen, eller avkrysningsbokser i en dialog. Dette må du endre:
  - `options` → `suggestions`. Er `label` og `value` like, kan du sende inn en `string[]`, og da er verdien en `string[]` som før. Med objekter setter du `optionLabel="label"` og `dataKey="value"`, og da er verdien en liste med objekter.
  - `selectionChange` → `valueChange`. `value`, `formControl`, `ngModel`, `placeholder` og `disabled` virker som før.
  - `aria-label` → `label` eller `ariaLabel`. `size` → `data-size`. `searchPlaceholder` finnes ikke, fordi feltet selv er søkefeltet.
  - Ikke legg Suggestion i tabellhodet, for chipsene gjør cellene høye.

  Se migreringsguiden på https://hviktor.no/komponenter/multi-select og eksemplene under kolonnefiltrering på https://hviktor.no/komponenter/table.

### @helsevestikt/hviktor-icons

Ingen endringer i denne releasen.

## [0.5.3] – 2026-12-04

### @helsevestikt/hviktor-angular

#### Added

- README beskriver kravene: Angular 17.3 eller nyere, `"skipLibCheck": true` i `tsconfig.json` (typefilene til `@digdir/designsystemet-web` og `@u-elements/*` importerer typer fra React, Preact, Svelte, Vue, Qwik og Solid), og at `@helsevestikt/hviktor-icons` krever Angular 20 eller nyere.

#### Changed

- **Breaking:** Krever nå Angular 17.3 eller nyere (`peerDependencies`: `>=17.3.0 <23.0.0`). Angular 17.0–17.2 har aldri fungert, fordi pakken bruker `model()`, `output()` og signal-inputs med `transform`, som krever 17.2 eller nyere.

#### Fixed

- Tabs: Pakken bygger igjen på Angular 17.3–18. `HviTabs` brukte `linkedSignal` og `afterRenderEffect` fra Angular 19. Siden hele pakken ligger i én fil, feilet bygget med `export 'linkedSignal' … was not found in '@angular/core'` også i apper som ikke bruker Tabs. Tabs virker som før: valgt fane følger `value`/`defaultValue` og kan endres av brukeren.
- `@angular/forms` er lagt til i `peerDependencies`. Pakken importerer fra `@angular/forms`, men oppga det ikke som avhengighet.

### @helsevestikt/hviktor-icons

Ingen endringer i denne versjonen.

## [0.5.2] – 2026-11-19

### @helsevestikt/hviktor-angular

#### Added

- Tailwind CSS: Ny fil `@helsevestikt/hviktor-angular/tailwind.css` som gjør temaets farger, skygger, radiuser og tekststørrelser om til Tailwind-klasser. Skriv `bg-background-tinted border-b border-border-subtle` i stedet for `var(--ds-color-background-tinted)` og `var(--ds-color-border-subtle)`. Klasser uten fargenavn følger nærmeste `data-color` og bytter med `data-color-scheme`. Krever Tailwind CSS v4. Importer fila først i `styles.css`:

  ```css
  @import '@helsevestikt/hviktor-angular/tailwind.css';
  @import '@helsevestikt/hviktor-angular/styles.css';
  @import 'tailwindcss';
  ```

  Med utvidelsen Tailwind CSS IntelliSense i VS Code får du forslag til klassene mens du skriver. Se README for alle klassene.

#### Changed

- ng add: Med Tailwind v4 legges `tailwind.css` inn sammen med `styles.css` og `tailwindcss`, i rekkefølgen over. Uten Tailwind legges Tailwind-importene inn utkommentert, med en forklaring om hvordan de tas i bruk. Kjører du `ng add` på nytt og svarer ja til Tailwind, fjernes kommentarene. Med Tailwind v3 legges ikke `tailwind.css` inn.

- Tailwind CSS: Avstandsklasser som `p-4` og `gap-2` bruker Designsystemets avstander (`--ds-size-*`) for tallene 0–15, 18, 22, 26 og 30, og skalerer med `data-size`. Andre tall bruker Tailwinds egen skala. Alle klassene vises på hviktor.no/tailwind.

- Chip: `<button hviChip>` får nå `type="button"` som standard, slik at chipen ikke sender inn et omsluttende skjema ved klikk. Ny input `type` (`'button' | 'submit' | 'reset'`). Bruker du chipen som innsendingsknapp, må du nå sette `type="submit"` eksplisitt. ([#433](https://github.com/HelseVestIKT/hviktor/issues/433))

#### Fixed

- ng add: Beholder Tailwind v3 når prosjektet allerede bruker det. Før kunne et Angular 19-prosjekt med Tailwind v3 få Tailwind v4 sitt PostCSS-oppsett i tillegg, slik at bygget feilet.

- Tooltip: En tooltip som slås av igjen (f.eks. `[hviTooltip]="vis() ? 'Kopier' : ''"`) viser ikke lenger en tom boble med bare pila når du holder musa over. Elementet beholder også sin egen `aria-label`/`aria-description` når tooltipen er av. ([#432](https://github.com/HelseVestIKT/hviktor/issues/432))

### @helsevestikt/hviktor-icons

Ingen endringer i denne releasen.

## [0.5.1] – 2026-11-12

### @helsevestikt/hviktor-angular

#### Added

- Alert: Lagt til input size.

- ToggleGroup: Støtter nå både `string` og `number` som verdi, f.eks. `[value]="0"`. Typen på `value`/`valueChange` utledes fra det du binder til `[value]`/`[(value)]`, så eksisterende bruk med strenger fungerer som før. Verdiene sammenlignes strengt, så `[value]="0"` matcher ikke `value="0"`.

- SuggestionMultiple: Ny komponent `<hvi-suggestion-multiple>` for flervalg. Verdien er alltid en liste (`T[]`), og en tom liste når ingenting er valgt.

- Suggestion: Viser «Ingen treff» når ingen alternativer matcher (`emptyText`), og «Søker …» mens `loading` er satt og det ikke finnes forslag (`loadingText`).

- Suggestion: Åpne/lukk-knapp til høyre i feltet. Pila snus når lista er åpen, og knappen kan klikkes for å lukke lista. Når feltet har tekst, vises tøm-knappen i stedet.

- Suggestion: `createOption` lager et nytt alternativ av teksten brukeren skriver når `creatable` er satt. Påkrevd når alternativene er objekter.

- Suggestion: `createText` overstyrer teksten på «Legg til»-valget når `creatable` er satt.

- Suggestion: Advarsel i konsollen i dev-modus når alternativene er objekter uten `optionLabel`, og når `creatable` brukes med objekter uten `createOption`.

#### Changed

- **Brekkende endring**: Suggestion er delt i to komponenter. `<hvi-suggestion>` er nå bare enkeltvalg med verdi `T | null`, og `multiple`-input er fjernet. Bytt `<hvi-suggestion [multiple]="true">` til `<hvi-suggestion-multiple>` og importer `HviSuggestionMultiple`. Tomt flervalg gir nå `[]` i stedet for `null`.

- **Brekkende endring**: Suggestion bruker Designsystemets norske skjermlesertekster. `HVI_SUGGESTION_SR_TEXT` og `clearLabel` er fjernet. Bruk `srText.clear` i stedet for `clearLabel`. Tøm-knappen heter nå «Fjern tekst» som standard. `srText` overstyrer bare tekstene som settes, og støtter nå også `clear`, `toggle`, `plural` og `singular`.

- Oppdatert `@digdir/designsystemet-css`, `-web` og `-types` til 1.24. Se [Designsystemets releasenotes](https://github.com/digdir/designsystemet/releases/tag/v1.24.0) for endringer i stil, blant annet at elementer med `data-color` nå får tekstfarge fra fargen, og mindre avrundede hjørner på Alert, Error summary og Table.

- Suggestion: Designsystemet har fått engelske skjermlesertekster som standard. Norske tekster brukes når siden har `lang="no"`, `lang="nb"` eller `lang="nn"`, så sjekk at `<html>` har riktig `lang`.

- Search: Designsystemet har faset ut Search og fjerner den i neste hovedversjon. `hvi-search` har nå egen stil og fungerer videre. Klassen er endret fra `ds-search` til `hvi-search`, så egen CSS som overstyrer `.ds-search` må oppdateres.

- Search: Tømmeknappen vises bare når feltet har tekst. Legg til `placeholder=" "` på feltet for at dette skal virke. Eksemplene viser også `enterkeyhint="search"`, som gir søketast på mobil.

- Dialog: Uten `title` får dialogen nå navn fra første overskrift (h2–h6) i innholdet, som i Designsystemet. «Dialogboks» brukes bare når det ikke finnes noen overskrift.

- Dialog: Eget `aria-label` eller `aria-labelledby` på dialogen overstyrer nå `title` som tilgjengelig navn. Tidligere ble det overskrevet.

#### Fixed

- Suggestion: `completeMethod` ble sendt en ekstra gang med teksten fra `optionLabel` når et forslag ble valgt i enkeltvalg. Nå sendes den bare når brukeren skriver eller tømmer feltet. (#428)

- Suggestion: Med `creatable` ble nye verdier strenger selv om alternativene var objekter. Bruk `createOption`.

- Suggestion: Skjermlesertekster med «å» ble lest opp som «\e5» fordi Designsystemets CSS-variabler ikke ble gjort om.

### @helsevestikt/hviktor-icons

Ingen endringer i denne releasen.

## [0.5.0] – 2026-11-05

### @helsevestikt/hviktor-angular

#### Added

- FileUpload: Lagt til ny komponent for filopplasting. Denne er ikke ferdig og en må regne med brekkende endrigner senere dersom den tas i bruk.
- CardLink og CardButton: Disse manglet inputs for color og variant. Dette er lagt til.

#### Changed

- Suggestion: Lagt til readOnly-styling lik andre skjema-element i Hviktor.
- JSDocs: Alle linkene for mer informasjon er endret til å peke mot komponenten sin side på hviktor.no. JSDocs er det som vises når du hovrer over et HTML-element i f.eks. VS Code.
- Lagt til info i README om webfonten Albert Sans og hvordan den håndteres på IIS. Se README for detaljer.

### @helsevestikt/hviktor-icons

Ingen endringer i denne releasen.

## [0.4.3] – 2026-10-29

### @helsevestikt/hviktor-angular

#### Added

- Textfield: Lagt til input for width (`auto` eller `full`).

#### Changed

- **Brekkende endring**: Textfield med `type="number"` gir nå `number` til skjemaet, og `null` når feltet er tomt, slik som `<input type="number">`. Tidligere fikk man en string.

#### Fixed

- Textfield: Prefiks og suffiks leses nå opp av skjermlesere.
- Textfield: `size` hadde ingen effekt. Dette er fikset.
- Textfield: Når `id` var satt, ble ikke label koblet til feltet. Dette er fikset.
- Tabs: Fanen byttes nå når `value` endres. Bruk `[(value)]` hvis du styrer fanene fra koden.

### @helsevestikt/hviktor-icons

Ingen endringer i denne releasen.

## [0.4.2] – 2026-10-15

### @helsevestikt/hviktor-angular

#### Added

- Fieldset: UU-forbedringer for radio.
- Popover: UU-forbedringer og fokusstyring.

#### Changed

- Dialog: forbedret håndtering av backdrop klikk.

#### Fixed

- FieldCounter: Endret til display: block for å få effekt av margin-regler.

### @helsevestikt/hviktor-icons

#### Added

- Det er lagt til tre ikoner vi har laget selv. Alle tre ligger under kategorien Formatting.

## [0.4.1] – 2026-10-08

### @helsevestikt/hviktor-angular

#### Added

- Badge: Lagt til input for size.
- MultiSelect: Lagt til input for value for bedre styring av valgt verdi.
- Table: Lagt til nytt direktiv, hviTableScroll, for horisontal scrolling på små skjermer. Tabeller kan pakkes inn i et element med dette direktivet for å aktivere scrolling av selve tabellen og hindre at elementer i f.eks. header brytes over flere linjer.

#### Fixed

- Tidligere hvis man hadde nestede tabs, så ble den ytterste tabben påvirket av value change fra den innerste. Dette skal ikke skje nå.

### @helsevestikt/hviktor-icons

Ingen endringer

## [0.4.0] – 2026-10-01

### @helsevestikt/hviktor-angular

#### Changed

- Oppdatert @digdir pakkene til 1.23.0 (https://github.com/digdir/designsystemet/releases/tag/v1.23.0)

### @helsevestikt/hviktor-icons

#### Changed

- Brekkende endringer: alle ikoner er gjort om fra webcomponents til angular komponenter. Se hviktor.no/ikoner (https://hviktor.no/ikoner) for installasjon og bruk.
  Har du brukt webcomponents-versjonen av ikonene, må du endre til angular-komponentene ved å importere ikonet fra `@helsevestikt/hviktor-icons` og legge ikonet til i imports-arrayet. Det er ikke nødvendig å endre noe i html-koden.

## [0.3.6] – 2026-09-17

### Changed

- Oppdatert @digdir pakkene til 1.22.0 (https://github.com/digdir/designsystemet/releases/tag/v1.22.0)

### Fixed

- Fikset en liten feil i README som sa at pakken bare var støttet opp til Angular 21.

## [0.3.5] – 2026-09-11

### Added

- Lagt til nytt direktiv: hviCardLink. Direktovet gjør et helt kort klikkbart.
- Lagt til ny nabefalt bruk av togglegroup med label i stedet for button.

### Changed

- digdir pakker oppdatert til 1.21.1. Releasenotes her: https://github.com/digdir/designsystemet/releases/tag/v1.21.1
- hviktor-angular bruker nå vårt eget theme bygget med [Temabyggeren](https://designsystemet.no/no/fundamentals/start-here/own-theme)

### Fixed

- Tooltip med tom verdi viste likevel en tom boks. Dette er fikset.
- Paginator viser nå aktiv side med farget bakgrunn.

## [0.3.4] – 2026-09-01

### Added

- Table: autoResetPageIndex tilgjengelig som input

### Changed

- Oppdatert @digdir-pakker til 1.20.0

### Fixed

- Paginator: forbedringer ved å unngå store hopp ved sidebytte

## [0.3.3] – 2026-08-13

### Added

- HviTextfieldType er eksportert fra pakken, så konsumenter kan typebinde variabler som holder en input-type
- [(value)] for toveisbinding direkte mot et signal, i tillegg til ngModel og formControlName
- Ny demoseksjon som viser toveisbinding og at feltet oppdateres når verdien settes programmatisk

### Changed

- hvi-textfield er skrevet om fra @Input-dekoratorer til signalbaserte inputs. Ingen endring i API-et — eksisterende bruk fungerer som før
- counterLimit, rows, size og maxLength konverteres nå til tall når de settes som attributter
- disabled fra input-et og disabled fra reactive forms kombineres nå med OR i stedet for å overskrive hverandre

### Fixed

- Verdien i feltet oppdaterte seg ikke når den ble satt utenfra i soneløse applikasjoner eller signalbaserte skjemaer. Komponenten skrev til vanlige felt, som ikke utløser change detection uten zone.js (#346)
- Required-taggen fulgte ikke med når requiredMode endret seg på `<form hviForm>`, fordi skjemaets signal ble lest fra en getter uten avhengighetssporing

## [0.3.2] – 2026-08-13

Suggestion: Breaking changes. Alle beskrevne endringer under gjelder Suggestion.

hvi-suggestion er skrevet om til én komponent med et API som ligner PrimeNG sin Autocomplete. hvi-suggestion-datalist og hvi-suggestion-option er fjernet.

Komponenten rendrer nå ds-field, label, input, tøm-knapp og forslagsliste selv. Alternativene sendes inn med suggestions, og verdien settes med ngModel, formControlName eller [(value)].

```html
<hvi-suggestion
  label="Velg en kommune"
  [(ngModel)]="kommune"
  [suggestions]="treff"
  (completeMethod)="sok($event)"
  optionLabel="navn"
/>
```

### Added

- Støtte for ngModel og formControlName via ControlValueAccessor
- Forhåndsvalgt verdi — verdien trenger ikke ligge i forslagslista
- completeMethod for å fylle lista fra backend, med filter og loading
- optionLabel og dataKey for objekter, og <ng-template #item> for egen visning. Verdien du får ut er hele objektet, ikke en streng
- maxVisible (standard 100) begrenser hvor mange alternativer som rendres samtidig. Filtreringen skjer nå i komponenten, så lange lister legger ikke tusenvis av noder i DOM. Er lista avkortet, vises en diskret melding nederst med hvor mange treff som gjenstår, overstyrbar med truncatedText
- label, description og error med automatisk kobling til inputfeltet
- Norske skjermlesertekster som standard, overstyrbart med srText

### Fixed

- Alternativene fikk aldri satt value og label, så ingen valg lot seg matche
- Tøm-knappen brukte <del>, som er faset ut i u-combobox

### Fortsatt kjente begrensinger

Forslagslista kan åpne over inputfeltet ved første åpning, og flytte seg når innholdet rundt endrer størrelse. Dette styres av Designsystemet og u-elements, og er meldt videre.

### Migrering

Erstatt hvi-suggestion-datalist og hvi-suggestion-option med [suggestions], og `<input hviInput>` med label-attributtet. Se demosiden for eksempler.

## [0.3.1] – 2026-07-02

### Changed

- Oppdatert ng-add schematic til å håndtere tailwind versjon samt riktig implementasjon av hviktor-icons

## [0.3.0] – 2026-06-29

### Added

- Lagt til aria-label på tabs.
- Lagt til støtte for custom sorting på tabell-kolonner.
- Lagt til støtte for single-mode i radutvidelse på Table.

### Changed

- Diverse UU-forbedringer i Table.
- Lagt til block-luft på Search-komponenten.
- Oppdatert `@digdir/designsystemet-css` og `@digdir/designsystemet-web` til 1.18.0.

## [0.2.2] – 2026-06-18

### Fixed

- Liten fiks i schematics etter oppdatering av Angular til 22.0.2

## [0.2.1] – 2026-06-18

### Added

- unit-tester for flere komponenter
- size-input for input-komponenten

### Changed

- u-details er tatt bort fra details-komponenten.
- forbedret a11y i field, fieldset og form.
- oppdatert `@digdir/designsystemet-css` og `@digdir/designsystemet-web` til 1.16.0.

### Fixed

- required-tag i all-required modus har nå tilstrekkelig margin

## [0.2.0] – 2026-06-04

### Added

- Size input for ToggleGroup.
- Outline variant for field (gjelder checkbox, radio og switch når de er i en hvi-field).

### Changed

- Forbedret aria-label på Pagination.
- Liten endring i alt tekst for logoer.
- Lenkekort er forbedret.
- Oppdatert `@digdir/designsystemet-css` og `@digdir/designsystemet-web` til 1.15.0.
- Pakken støtter angular 22.

### Fixed

- Weight på label er fikset
- Lagt til luft i skjemaelementer

## [0.1.8] – 2026-05-08

### Added

- Unit- og e2e-tester samt forbedret jsdocs for divider, dropdown, error summary label
- Card som knapp
- Dialog: Lagt til title input som oppretter et h2-element og setter aria-label på dialogen for bedre tilgjengelighet. Kan overstyres ved å sette `aria-label` direkte på dialog-komponenten i HTML. Dialog uten title får aria-label "Dialogboks" som default.
- Alert: På samme måte som dialog er det lagt til title-input som hvis den brukes oppretter en h2 i alerten og setter aria-label til det samme som title. En alert uten title får default-verdier på aria-label basert på color (error får "Feilmelding", info/success/warning får "Melding"). Aria-label kan overstyres ved å sette `aria-label` direkte på Alert-komponenten i HTML. Alert har også fått en max-width.

### Changed

- AvatarStack: UU forbedringer og oppdatering av tester
- Button: Ikon-knapp får default aria-label "Knapp med ikon". fullWidth-inputen er fjernet.
- Lenkekort: Forbedringer.
- Oppdatert `@digdir/designsystemet-css` og `@digdir/designsystemet-web` til 1.14.0.

### Fixed

- Label har nå støtte for tre font-weights

## [0.1.7] – 2026-04-30

### Added

- Dialog: skrevet om som komponent for å få på plass all funksjonalitet. Lagt til støtte for alle varianter i Designsystemet.

### Changed

- Tvinger normal font-weight på MultiSelect
- Selected items i MultiSelect vises i kommaseparert liste så lenge det er plass, og ellers som X elementer valgt
- A11y forbedringer på MultiSelect
- Table demo oppdatert til å bruke MultiSelect for kolonnefiltrering
- A11y forbedringer på table
- Default role på Alert utifra color (error får role="alert", info/success/warning får role="status"). Kan overstyres ved å sette `role`-attributt direkte på Alert-komponenten.

### Fixed

- Dobbel scrollbar i MultiSelect
- Card: Lenkekort er fikset og vises korekt

## [0.1.6] – 2026-04-21

### Changed

- Updates @digdir/designsystemet-css and @digdir/designsystemet-web to 1.13.2.

## [0.1.5] – 2026-04-21

### Changed

- Fjernet ariaLabel som input fra flere komponenter. Aria-attributter brukes som vanlig ved å sette `aria-label` direkte på komponenten i HTML, for mer fleksibilitet og enklere tilpasning.

## [0.1.4] – 2026-04-16

### Added

- Added js docs, unit test and e2e test for details- and dialog component
- Added drawer to dialog component
- Added HVIKTOR logo

### Changed

- Enhanced tests

## [0.1.3] – 2026-04-13

### Added

- Unit and E2E tests for table
- Column filtering and row expansion added to table component
- Size attribute added to select component for small/medium/large options

### Changed

- Table now uses Tanstack Table under the hood for improved performance and features. API is mostly unchanged, but some internal logic and rendering has been refactored.

## [0.1.2] – 2026-04-10

### Added

- Unit and E2E tests for button, breadcrumbs, checkbox and chip.

### Changed

- Breadcrumbs rewritten to use digir web package
- Improved JS docs for above components.

### Fixed

- Alert: Fixed layout issues by setting display: block, height: fit-content, and align-self: flex-start on the host element. Prevents the component from overlapping siblings, stops the icon from overflowing, and ensures the alert height is determined by its content rather than stretched by surrounding elements.

## [0.1.1] – 2026-03-31

### Changed

- Oppdatert README

## [0.1.0] – 2026-03-31

### Added

- Første offisielle versjon publisert til npm

## [0.0.27] – 2026-03-30

### Changed

- Demo-badge lagt til i repo-README
- CHANGELOG flytta til `projects/hviktor/` (publiseres med npm-pakken)
- Oppdatert publiseringsrutine i README til å bruke `npm run release`

## [0.0.26] – 2026-03-30

### Fixed

- Lagt til `repository`-felt i package.json for npm provenance

## [0.0.25] – 2026-03-30

### Fixed

- Publish-workflow bruker nå `--allow-same-version` for å unngå feil ved re-publisering

## [0.0.24] – 2026-03-30

### Added

- Release-script (`npm run release`) for automatisk versjonering og tagging
- `--provenance`-flagg i publish-workflow for pakkeintegritet
- CHANGELOG, CONTRIBUTING, RELEASE og USAGE_EXAMPLE dokumentasjon
- E2E-tester (Playwright) i PR-sjekk workflow
- Badges i README (npm, CI, Angular, lisens, demo)

## [0.0.23] – 2026-03-30

### Added

- Installasjonsinstruksjoner for `@helsevestikt/hviktor-icons` i README

## [0.0.22] – 2026-03-28

### Added

- Valg for å installere `@helsevestikt/hviktor-icons` via ng-add schematic
- Import av hviktor-icons til `main.ts` via ng-add
- Tailwind CSS er nå valgfri i ng-add (default: No)

## [0.0.21] – 2026-03-27

### Fixed

- `getStylesPath` ekskluderer nå styles fra `node_modules`

## [0.0.20] – 2026-03-27

### Changed

- README oppdatert til å anbefale `ng add` for automatisk oppsett

## [0.0.19] – 2026-03-27

### Fixed

- Postbuild-script inkluderer nå `package.json` og oppretter `.npmignore`
- Lagt til schematics `package.json` for korrekt publisering

## [0.0.18] – 2026-03-26

### Added

- `ng add @helsevestikt/hviktor-angular` schematic med automatisk oppsett:
  - Legger til styles.css-import
  - Valgfri Tailwind CSS-installasjon og -konfigurasjon
  - Forhindrer duplikate avhengigheter

### Changed

- Publiserings-workflow bygger nå schematics som eget steg

## [0.0.17] – 2026-03-20

### Added

- **required-tag** komponent
- **logo** komponent med støtte for alle Helse Vest-foretak (HVikt, HST, HST-SUS, HFD, HFO, SAV)
- **textfield** komponent med label, description, prefix/suffix, error og counter
- **avatar-stack** komponent
- **table** direktiv med sortering, paginering og hover/zebra/border
- **pagination** komponent
- Scaffold-demo-script for raskere oppsett av demo-sider
- Markering av komponenter som `ds` (designsystemet) eller `hvi` (Hviktor-spesifikk)
- Blazor-støtte for ikoner

### Changed

- Alle demosider får nå navn og beskrivelse fra sentral komponentliste
- Prestart-script for 90 % raskere bygg under utvikling
- Oppgradert `@digdir/designsystemet-css` til 1.13.1 og floating-ui

## [0.0.16] – 2026-03-15

### Added

- Code examples for breadcrumbs og button i demo-appen
- Issue templates for bug, feature og ny komponent
- `highlight.js` for syntax highlighting i demo

### Changed

- README konsolidert — all script/workflow-info flyttet til rot-README

## [0.0.15] – 2026-03-12

### Added

- **tabs** komponent
- **spinner** komponent
- **skip-link** direktiv
- **tooltip** direktiv
- **toggle-group** komponent
- **textarea** demo
- **switch** demo
- **search** komponent med demo
- **radio** demo
- **input** demo
- **fieldset** demo med validering
- **field** komponent med counter
- **error-summary** demo
- **checkbox** demo

## [0.0.14] – 2026-03-08

### Added

- **skeleton** komponent
- **select** direktiv med demo
- Dark mode-støtte i demo-appen

### Changed

- Ny layout for demo-appen med sidemeny
- Scaffold-demo-script for raskere oppretting av demo-sider
- Forbedret forms-demo

## [0.0.13] – 2026-03-05

### Added

- **popover** komponent med floating-ui

## [0.0.12] – 2026-03-03

### Added

- Validatorer for forms
- Versjon-check-script (`npm run version:check`)

### Changed

- Forbedret input-dokumentasjon

## [0.0.11] – 2026-03-01

### Changed

- Oppgradert `@digdir/designsystemet-css` og relaterte pakker
- Fjernet unødvendig charset-regel

### Added

- PR quality gate workflow (lint, test, build)
- Publish-to-npm workflow med tag-basert utgivelse
- Verifisering at tag er på main-branch
- Status badges i README
- GitHub Pages deploy-workflow for demo-appen

## [0.0.10] – 2026-02-28

### Fixed

- Fjernet provenance-flag (intern repo)

## [0.0.9] – 2026-02-28

### Fixed

- Bruk npm token for publisering

## [0.0.8] – 2026-02-28

### Fixed

- OIDC-konfigurasjon for npm publish

## [0.0.7] – 2026-02-25

### Added

- Første publiserbare versjon
- GitHub Actions workflows
- **list** direktiv
- Oppsett for npm-publisering
- **error-summary** komponent
- **tag** komponent
- **forms**-system: form, fieldset, field, input, control-invalid, validation-message
- Angular 17–21 støtte
