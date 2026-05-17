# Tres en raya con flujo Jira, GitHub y Jenkins

Aplicacion web jugable creada con Vue.js para la practica de entorno profesional.

## Funcionalidades

- Tablero interactivo de tres en raya.
- Deteccion de ganador.
- Deteccion de empate.
- Cambio de turno entre jugador X y jugador O.
- Marcador persistente en el navegador.
- Reinicio de ronda y reinicio de marcador.

## Comandos

```bash
npm install
npm run dev
npm run lint
npm test
npm run build
```

## Deploy en Firebase

1. Copia `.firebaserc.example` como `.firebaserc`.
2. Sustituye `tu-id-de-proyecto-firebase` por el id real del proyecto Firebase.
3. Ejecuta:

```bash
npm run build
npx firebase-tools deploy --only hosting
```
