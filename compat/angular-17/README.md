# Kompatibilitetstest: Angular 17.3

En liten app på den eldste Angular-versjonen hviktor-angular støtter (17.3). CI bygger biblioteket,
pakker det med `npm pack` og bygger denne appen med pakken. Feiler bygget, bruker biblioteket et
API som ikke finnes i Angular 17.3 (f.eks. `linkedSignal` eller `afterRenderEffect` fra Angular 19).

Kjøre lokalt (krever Node 18.13+ eller 20.9+, som Angular 17 støtter):

```bash
npm run build:lib
cd dist/hviktor-lib && npm pack --pack-destination ../../compat/angular-17 && cd ../..
cd compat/angular-17
npm install --no-audit --no-fund ./helsevestikt-hviktor-angular-*.tgz
npx ng build
```

Pakken installeres fra en tarball og ikke med `file:`, så den bruker appens Angular 17 og ikke
Angular-versjonen i rot-`node_modules`.
