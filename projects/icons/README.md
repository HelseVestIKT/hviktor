# Hviktor Icons

En samling med 900+ Angular-ikoner basert på NAV Aksel.

## Installasjon

Krever Angular `>=20.0.0 <23.0.0` (Angular 20–22). For Angular 17.3–19 kan `@helsevestikt/hviktor-angular` brukes uten ikonpakken.

```bash
npm install @helsevestikt/hviktor-icons
```

## Funksjoner

- 900+ ikoner basert på NAV Aksel
- Noen egenutviklede ikoner der Aksel ikke har det vi trenger. De brukes på samme måte som de andre.
- Standalone Angular-komponenter
- Enkeltimport av enkel-ikoner for god bundle-kontroll
- Valgfri all-icons entrypoint for rask IntelliSense i demo/playground
- Tre innebygde størrelser: `sm` (16px), `md` (24px), `lg` (32px)
- Arver farge gjennom `currentColor`
- TypeScript-typinger

## Bruk

Du kan importere enkelt-ikoner (anbefalt for produksjon), eller bruke all-icons entrypoint i demo/playground for rask utvikling. Ikonene følger automatisk tekstfargen på siden, så de tilpasser seg for eksempel fargen i en knapp.

### Angular

```ts
import { Component } from '@angular/core';
import { HviIconAirplane, HviIconPerson } from '@helsevestikt/hviktor-icons';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [HviIconAirplane, HviIconPerson],
  template: `
    <hvi-icon-airplane size="lg"></hvi-icon-airplane>
    <hvi-icon-person size="md"></hvi-icon-person>
  `,
})
export class AppComponent {}
```

### Angular (valgfritt: alle ikoner)

Hvis du vil ha rask IntelliSense-oppslag i templates kan du importere `HVI_ALL_ICONS`
fra en egen entrypoint:

```ts
import { Component } from '@angular/core';
import { HVI_ALL_ICONS } from '@helsevestikt/hviktor-icons/all-icons';

@Component({
  standalone: true,
  imports: [...HVI_ALL_ICONS],
  template: `<hvi-icon-person />`,
})
export class AppComponent {}
```

Merk: For produksjonskode med fokus på bundle-størrelse anbefales per-ikon imports
fra `@helsevestikt/hviktor-icons` i stedet for `HVI_ALL_ICONS`.

## Tilgjengelighet

Ikonene er dekorative og skjules for hjelpemidler med `aria-hidden="true"`. Ikke bruk et ikon alene for å formidle informasjon. Bruk synlig tekst, eller gi det omsluttende interaktive elementet et tilgjengelig navn, for eksempel:

```html
<button type="button" aria-label="Lukk">
  <hvi-icon-x-mark></hvi-icon-x-mark>
</button>
```

## Størrelse

Tre forhåndsdefinerte størrelser er tilgjengelige via `size`-attributtet:

- `size="sm"` - 16px
- `size="md"` - 24px (standard)
- `size="lg"` - 32px

```html
<hvi-icon-checkmark size="sm"></hvi-icon-checkmark>
<hvi-icon-checkmark size="md"></hvi-icon-checkmark>
<hvi-icon-checkmark size="lg"></hvi-icon-checkmark>
```

## Tilgjengelige ikoner

Alle ikoner fra NAV Aksel er tilgjengelige med navnmønsteret:

- `hvi-icon-{name}`

Eksempler:

```html
<hvi-icon-checkmark size="md"></hvi-icon-checkmark>
<hvi-icon-x-mark size="md"></hvi-icon-x-mark>
<hvi-icon-chevron-down size="sm"></hvi-icon-chevron-down>
<hvi-icon-person size="lg"></hvi-icon-person>
```

Se ikonene som faktisk følger med Hviktor i [ikonoversikten](https://hviktor.no/ikoner). For NAV Aksels kildeikoner, se [Aksel-ikonene](https://aksel.nav.no/komponenter/ikoner).

## Krav

- `@angular/core >=20.0.0 <23.0.0`
- Standalone Angular-komponenter

## Lisens

MIT
