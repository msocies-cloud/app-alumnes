# App del vocabulari del Firó de Sóller

Petita app web estàtica pensada per treballar el vocabulari del Firó de Sóller amb alumnat de l'aula d'acollida lingüística de català.

## Com obrir-la en local

1. Obre el fitxer `index.html` amb el navegador.
2. Si tens Vercel CLI, també la pots provar amb `vercel dev`.

## Deploy a Vercel

Segons la documentació oficial de Vercel, un projecte amb HTML, CSS i JavaScript estàtic es pot desplegar directament, i `vercel.json` permet ajustar comportaments com capçaleres i rutes:

- [Import an existing project](https://vercel.com/docs/getting-started-with-vercel/import)
- [Static Configuration with vercel.json](https://vercel.com/docs/project-configuration/vercel-json)

Passes ràpides:

1. Instal·la la CLI si et fa falta: `npm i -g vercel`
2. Entra dins aquesta carpeta.
3. Executa `vercel` per al primer deploy.
4. Executa `vercel --prod` per publicar la versió de producció.

Aquest projecte ja inclou:

- `vercel.json` amb capçaleres de caché adequades per a assets estàtics.
- `package.json` amb scripts per `vercel dev`, `vercel` i `vercel --prod`.
- `.gitignore` per evitar pujar la carpeta local `.vercel`.

## Què inclou

- Diccionari visual per categories.
- Cerca de vocabulari.
- Lectura en veu alta amb la síntesi de veu del navegador.
- Activitats ràpides de classificació i definicions.
- Referència didàctica a les banderes tradicionals dels pagesos/cristians i dels moros.
- Correccions incorporades segons ús real del Firó, com el crit `A la lluita, sollerics!`.

## Fonts de context cultural

- Ajuntament de Sóller: `El Firó de Sóller`
- Pregó de la Fira de Sóller 2011
- Wikipedia: `Firó de Sóller`
