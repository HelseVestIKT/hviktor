# Kompatibilitetstest: Angular 17.3

En liten app på den eldste Angular-versjonen hviktor-angular støtter (17.3). CI bygger biblioteket,
pakker det med `npm pack` og bygger denne appen med pakken. Feiler bygget, bruker biblioteket et
API som ikke finnes i Angular 17.3 (f.eks. `linkedSignal` eller `afterRenderEffect` fra Angular 19).

Kjøre lokalt (krever Node 18.13+ eller 20.9+, som Angular 17 støtter). Kopier appen ut av
repoet først, ellers kan pakker appen mangler bli hentet fra Angular 22 i rot-`node_modules`:

```bash
npm run build:lib
cp -r compat/angular-17 /tmp/angular-17
cd dist/hviktor-lib && npm pack --pack-destination /tmp/angular-17 && cd ../..
cd /tmp/angular-17
npm install --no-audit --no-fund ./helsevestikt-hviktor-angular-*.tgz
npx ng build
```

Pakken installeres fra en tarball og ikke med `file:` av samme grunn: med en symlink ville den
brukt Angular-versjonen i rot-`node_modules`.

Importerer biblioteket en ny `@angular/*`-pakke, må den legges til i `package.json` her og i
`peerDependencies` i `projects/hviktor/package.json`.
