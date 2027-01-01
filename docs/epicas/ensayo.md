# Épica: ensayo

Rama: `epica/ensayo` · Estado: en curso

Sirve para probar el tablero. La redacta el agente y la aprueba la persona; por eso se salta el ejercicio de
diseño. El código se aprovechará en la página de estado.

## 1. Especificación

**Qué se quiere conseguir:** saber si un proyecto tiene desplegada su última versión y resumir el estado de varios.

**Qué queda fuera y por qué:** la página, leer versiones de Dokploy o GitHub y ordenar versiones. Pertenecen a la
épica de la página de estado. Tampoco se borra el ejemplo de la plantilla: su `.feature` es zona delicada.

**Escenarios:** `tests/aceptacion/ensayo.feature`. Los cubre enteros la tarea 1.

**Amenazas**, si hay datos o accesos: ninguna; son funciones sin entrada ni salida.

## 2. Huecos encontrados

| Hueco o contradicción | Respuesta |
| --- | --- |
| ¿Y si la versión desplegada es distinta pero más nueva? | `atrasado`: solo se mira si son iguales |
| ¿Y si no se conoce la última versión? | Es un error: `Falta la última versión` |
| ¿Cómo se representa un proyecto sin desplegar? | `deployed` vale `null` |
| ¿Qué devuelve el resumen sin proyectos? | El mismo texto, con ceros |

## 3. Diseño

Dos funciones puras, cada una en su fichero de `src/` y con sus tests al lado:

- `src/project-status.ts`: `projectStatus({ deployed, latest })` devuelve `al día`, `atrasado` o `sin desplegar`.
- `src/status-summary.ts`: `statusSummary(projects)` usa la anterior y devuelve un texto.

## 4. Plan

Aprobado por la persona el: 1 de enero de 2027. Las tareas 3 a 5 se añadieron y aprobaron el mismo día.

| N.º | Tarea | Depende de | Terminada cuando | Delicada |
| --- | --- | --- | --- | --- |
| 1 | `projectStatus`, con los pasos de `ensayo.feature` en `tests/aceptacion/pasos/ensayo.ts` | | Pasan los tres escenarios y hay un test del error `Falta la última versión` con `latest` vacío | No |
| 2 | `statusSummary` | 1 | Con dos proyectos al día y uno atrasado devuelve `Al día: 2 · Atrasados: 1 · Sin desplegar: 0`, y sin proyectos, los tres a 0 | No |
| 3 | `allUpToDate(projects)` en `src/all-up-to-date.ts` | 1 | Devuelve `true` si todos están al día y `false` si alguno no lo está; sin proyectos, `true` | No |
| 4 | Subir el ancho de línea a 120 en `.prettierrc.json` | 3 | `npm run lint` pasa con el nuevo ancho | Sí: configuración de las puertas |
| 5 | `outdatedCount(projects)` en `src/outdated-count.ts` | 1 | Con dos atrasados y uno al día devuelve 2; sin proyectos, 0 | No |

## 5. Cierre

- **Horas de la persona:**
- **Uso del plan de Claude:**
- **Fallos encontrados, y dónde se detectaron:**
- **Qué he aprendido:**
- **Regla, prueba o skill que se añade:**
