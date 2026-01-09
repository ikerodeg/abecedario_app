# Aventura del Abecedario 🦔📚

**Aventura del Abecedario** es una aplicación web educativa gamificada diseñada para niños de 5 años. El objetivo es reforzar el aprendizaje de la lectoescritura (vocales, consonantes, sílabas) sumergiendo al jugador en una narrativa heroica ambientada en el universo de Sonic.

El proyecto destaca por su enfoque técnico: **Bleeding Edge Web Standards**. Está construido enteramente con tecnologías web nativas modernas (2024-2026), evitando frameworks pesados para garantizar un código puro, didáctico y de alto rendimiento.

## 🚀 Características Principales

*   **Educativo & Divertido**: Combina retos de lectura con batallas contra jefes (Eggman, Metal Sonic, etc.).
*   **Feedback Multisensorial**: Uso de **Web Speech API** para que los personajes hablen (TTS) y efectos sonoros.
*   **Diseño Moderno**:
    *   Sistema de color perceptualmente uniforme con **OKLCH**.
    *   Layouts avanzados con **CSS Grid & Subgrid**.
    *   Componentes encapsulados y **CSS Nesting**.
    *   Animaciones fluidas con **View Transitions API**.
*   **Vanilla JS**: Arquitectura basada en ES Modules nativos, sin bundlers complejos ni dependencias externas.
*   **Persistencia**: Guardado de progreso local para desbloquear niveles.

---

## 📋 Lista de Tareas (Roadmap de Desarrollo)

El desarrollo sigue una metodología estricta paso a paso. A continuación se detalla el progreso actual del proyecto:

- [x] **Fase 1: Inicialización & Estándares Modernos**
    - [x] **Paso 1: Estructura del Proyecto**
        - [x] Micro-paso 1.1: Crear estructura de directorios (`src/css`, `src/js`, `assets`, etc.)
        - [x] Micro-paso 1.2: Crear archivo `index.html` base con CSP estricto
    - [x] **Paso 2: CSS Global & Tokens (OKLCH)**
        - [x] Micro-paso 2.1: Crear `src/css/reset.css` (Reset moderno)
        - [x] Micro-paso 2.2: Crear `src/css/tokens.css` (Variables OKLCH y Design Tokens)
        - [x] Micro-paso 2.3: Crear `src/css/utilities.css` (Clases utilitarias básicas)
        - [x] Micro-paso 2.4: Crear `src/css/main.css` (Importador principal)
    - [x] **Paso 3: Núcleo JS (Módulos)**
        - [x] Micro-paso 3.1: Crear `src/js/app.js` (Punto de entrada)
        - [x] Micro-paso 3.2: Configurar carga dinámica de módulos

- [ ] **Fase 2: Motor del Juego & Estado**
    - [ ] **Paso 1: State Management**
        - [x] Micro-paso 1.1: Crear `store.js` con `Object.groupBy` y `toSorted`
    - [ ] **Paso 2: Persistencia**
        - [x] Micro-paso 2.1: Crear servicio `storage.js` para LocalStorage
    - [x] **Paso 3: Audio TTS**
        - [x] Micro-paso 3.1: Crear servicio `audio.js` wrapper de Web Speech API

- [ ] **Fase 3: Interfaz de Usuario (UI)**
    - [x] **Paso 1: Menú Principal**
        - [x] Micro-paso 1.1: Layout de pantalla de título
        - [x] Micro-paso 1.2: Animación de entrada (Revisión Completa)
    - [ ] **Paso 2: Mapa de Niveles**
        - [ ] Micro-paso 2.1: Estructura Grid/Subgrid del mapa
        - [ ] Micro-paso 2.2: Lógica de desbloqueo visual

- [ ] **Fase 4: Lógica de Combate**
    - [ ] **Paso 1: Arena de Combate**
        - [ ] Micro-paso 1.1: Layout Arena (Héroe, Enemigo, UI Barras)
    - [ ] **Paso 2: Mecánica de Cartas**
        - [ ] Micro-paso 2.1: Implementar sistema de Cards seleccionables
    - [ ] **Paso 3: Loop Principal**
        - [ ] Micro-paso 3.1: Temporizador y Turnos

(Fases posteriores se detallarán al completar las anteriores)
