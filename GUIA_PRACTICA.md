# Guia para hacer la practica

## Que tienes que entregar

Al final necesitas un PDF con:

- Explicacion del proceso seguido.
- Capturas de Jira: tablero, tareas y sprints.
- Capturas de GitHub: ramas, commits y pull requests.
- Capturas de Jenkins: pipeline ejecutado.
- Problemas encontrados y soluciones.
- URL del repositorio de GitHub.
- URL de la aplicacion desplegada en Firebase.

## Tareas recomendadas para Jira

Crea un proyecto Scrum en Jira y un sprint. Puedes crear estas tareas:

| Tarea | Descripcion | Prioridad | Story points |
| --- | --- | --- | --- |
| SCRUM-1 | Crear proyecto Vue y estructura inicial | Alta | 2 |
| SCRUM-2 | Implementar tablero interactivo | Alta | 3 |
| SCRUM-3 | Implementar turnos y deteccion de ganador | Alta | 3 |
| SCRUM-4 | Implementar empate, reinicio y marcador | Media | 3 |
| SCRUM-5 | Anadir tests basicos del juego | Media | 2 |
| SCRUM-6 | Configurar Firebase Hosting | Alta | 2 |
| SCRUM-7 | Configurar Jenkins pipeline | Alta | 3 |
| SCRUM-8 | Preparar documentacion y capturas | Media | 2 |

Flujo para cada tarea:

1. Mover la tarea a `In Progress`.
2. Asignartela.
3. Crear la rama desde Jira o con el mismo nombre que indique Jira.
4. Hacer cambios en local.
5. Hacer commit con el formato `SCRUM-1: descripcion`.
6. Subir la rama a GitHub.
7. Crear Pull Request.
8. Mover la tarea a `In Review`.
9. Hacer merge a `main`.
10. Mover la tarea a `Done`.

## Orden recomendado

1. Instala Git si no lo tienes disponible en la terminal.
2. Crea un repositorio en GitHub.
3. Sube este proyecto al repositorio.
4. Crea el proyecto Scrum en Jira.
5. Conecta Jira con GitHub.
6. Crea las tareas de la tabla.
7. Crea ramas tipo `feature/SCRUM-2-tablero`.
8. Haz commits con el ID de Jira al principio.
9. Configura Firebase Hosting.
10. Configura Jenkins para ejecutar el `Jenkinsfile`.
11. Haz capturas de todo el proceso.

## Comandos utiles

```bash
npm install
npm run dev
npm run lint
npm test
npm run build
```

Cuando Git este instalado:

```bash
git init
git branch -M main
git add .
git commit -m "SCRUM-1: crear proyecto Vue inicial"
git remote add origin URL_DE_TU_REPOSITORIO
git push -u origin main
```

Para una tarea nueva:

```bash
git checkout -b feature/SCRUM-2-tablero
git add .
git commit -m "SCRUM-2: implementar tablero interactivo"
git push -u origin feature/SCRUM-2-tablero
```

## Jenkins

El archivo `Jenkinsfile` ya incluye estas etapas:

1. Instalacion de dependencias.
2. Lint.
3. Tests.
4. Build.
5. Deploy a Firebase cuando la rama es `main`.

En Jenkins tendras que crear una credencial o variable llamada `FIREBASE_TOKEN`.

## Firebase

1. Crea un proyecto en Firebase.
2. Activa Hosting.
3. Copia `.firebaserc.example` como `.firebaserc`.
4. Cambia `tu-id-de-proyecto-firebase` por el id real de Firebase.
5. Ejecuta `npm run build`.
6. Ejecuta `npx firebase-tools deploy --only hosting`.
