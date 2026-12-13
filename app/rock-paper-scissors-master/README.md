<img width="2880" height="1648" alt="desktop5" src="https://github.com/user-attachments/assets/5d082791-c49a-4851-9cc3-651409ae9019" /># Frontend Mentor - Rock, Paper, Scissors solution

Esta es una solución al desafio [Rock, Paper, Scissors challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/rock-paper-scissors-game-pTgwgvgH).

## Indice 

- [Resumen](#resumen)
  - [El desafío](#el-desafio)
  - [Captura de pantalla](#captura-de-pantalla)
  - [Enlaces](#enlaces)
- [Mi proceso](#mi-proceso)
  - [Desarrollado con](#desarrollado-con)
  - [Lo que he aprendido](#lo-que-he-aprendido)
  - [Desarrollo continuo](#desarrollo-continuo)
  - [Recursos útiles](#recursos-útiles)
  - [Colaboración con IA](#colaboración-con-ia)
- [Autor](#autor)
)

## Descripción general

### El desafío

Los usuarios deberían poder:

- Visualizar la disposición óptima del juego según el tamaño de pantalla de su dispositivo
- Jugar a «Piedra, papel o tijera» contra la computadora
- Mantener el marcador tras recargar el navegador _(opcional)_
- **Adicional**: Jugar a «Piedra, papel, tijera, lagarto, Spock» contra la computadora _(opcional)_

### Captura de pantalla

## Desktop

<img width="2880" height="1648" alt="desktop1" src="https://github.com/user-attachments/assets/44960188-c343-4f5c-b107-4d0daf894372" />
<img width="2880" height="1648" alt="desktop2" src="https://github.com/user-attachments/assets/281140b6-401c-475b-b405-db2aef4f6cf7" />
<img width="2880" height="1648" alt="desktop3" src="https://github.com/user-attachments/assets/27409333-fa7f-423f-bdb7-7cdfe39df75c" />
<img width="2880" height="1648" alt="desktop4" src="https://github.com/user-attachments/assets/b010caab-0191-4b62-9486-3c4d1e8bff38" />
<img width="2880" height="1648" alt="desktop5" src="https://github.com/user-attachments/assets/cf59ed7f-c078-411f-b30d-c889808fa974" />

## Mobile

<img width="750" height="1648" alt="mobile1" src="https://github.com/user-attachments/assets/5bc73108-e333-4761-aec7-1a854d69286a" />
<img width="750" height="1648" alt="mobile2" src="https://github.com/user-attachments/assets/d0413889-ca6a-4afe-aaaa-158462e46a13" />
<img width="750" height="1648" alt="mobile3" src="https://github.com/user-attachments/assets/a76ef042-5bf6-489f-bd27-3fd8f01b5a31" />
<img width="750" height="1648" alt="mobile4" src="https://github.com/user-attachments/assets/6fb0a0ba-2144-4bd4-9c0f-7ded19fb8a05" />
<img width="750" height="1648" alt="mobile5" src="https://github.com/user-attachments/assets/6f460e2c-7c8e-4abe-a03d-294309329991" />

### Links

- URL de la solución: https://github.com/GastonEE01/frontendMentor/tree/main/app/rock-paper-scissors-master
- URL del sitio en vivo: https://frontend-mentor-eight-chi.vercel.app/rock-paper-scissors-master

## Mi-proceso

### Construido con

- Marcado HTML5 semántico
- Propiedades personalizadas de CSS
- Flexbox
- CSS Grid
- Enfoque «mobile-first» (prioridad para dispositivos móviles)
- [React](https://reactjs.org/) - Biblioteca de JS
- [Next.js](https://nextjs.org/) - Framework de React
- [Material UI (MUI)](https://mui.com) - Biblioteca de componentes y estilos

### Lo que he aprendido

Al desarrollar este proyecto con Next.js, React, TypeScript y Material UI, pude reforzar varios conceptos clave del desarrollo frontend:

- **Posicionamiento (relative, absolute, fixed) y Flexbox:** Combiné un contenedor relative con fichas absolute para ubicar Piedra, Papel y Tijera en los vértices del triángulo, y separé el botón RULES (centrado en mobile con translateX(-50%)) del modal en un fragmento (<>...</>) para evitar que transform afecte el position: fixed del fondo.
- **Diseño responsivo y reordenamiento visual con Material UI (sx):** Adapté la pantalla de resultados entre mobile y escritorio usando flexWrap, flexDirection: { xs: "column-reverse", md: "column" } y la propiedad order de Flexbox, sin duplicar componentes.
- **Relieve 3D, ondas del ganador y fondos en CSS:** Apliqué múltiples sombras sólidas en boxShadow (incluyendo inset) para dar profundidad a cada ficha y mostrar los aros concéntricos únicamente detrás del ganador, junto con radial-gradient en background y ajustes de lineHeight y letterSpacing con Barlow Semi Condensed.
- **Estado compartido, TypeScript y persistencia con localStorage:** Levanté userPick y score a page.tsx, tipé callbacks y uniones ("rock" | "paper" | "scissors"), usé un diccionario (tokenConfig) para reutilizar íconos y colores, y sincronicé el puntaje en localStorage desde el cliente con useEffect (además de sumar transiciones con Framer Motion).

### Desarrollo continuo

En los próximos proyectos quiero seguir reforzando:

- **Maquetación con display y position: Practicar en un proyecto aparte cómo combinar Flexbox, position: relative, absolute, fixed y sticky (por ejemplo, barras laterales, modales centrados y botones flotantes para volver arriba con useRef) hasta dominarlos sin prueba y error.
- **Lógica en React y TypeScript: Ganar más soltura al modelar estados, funciones auxiliares y tipos en TypeScript sin depender de condicionales repetitivos, además de sumar más adelante la variante bonus del juego (Lizard, Spock).
- **Animaciones y sincronización de estado: Seguir puliendo transiciones con Framer Motion y profundizar en las recomendaciones de React para efectos y almacenamiento externo (useEffect y useSyncExternalStore).

### Recursos-utiles

- **Lenguaje CSS (ManzDev) - Guía en español que consulté para repasar display, position (relative, absolute, fixed, sticky), unidades relativas y diseño responsivo.
- **Documentación oficial de Next.js - Referencia para organizar rutas, layouts, metadatos y carga de tipografías con next/font.
- **Documentación oficial de React - You Might Not Need an Effect - Útil para entender por qué evitar actualizaciones síncronas dentro de useEffect y cómo interactuar con APIs del navegador como localStorage.
- **Documentación oficial de TypeScript - Consulta para tipar uniones literales, props de componentes y callbacks de useState.

### AI Colaboracion

Durante este desafío utilicé Gemini como apoyo de estudio y depuración mientras escribía los componentes:

- **Para qué lo usé: Aclarar dudas de CSS (lineHeight, letterSpacing, radial-gradient, múltiples sombras en boxShadow y conflictos entre transform y position: fixed), ordenar la lógica del turno de la casa con un diccionario (tokenConfig) y detectar errores de tipado en props y de acceso a localStorage en Next.js.
- **Qué funcionó bien: Ir probando cada cambio sobre mi propio código y entender la causa exacta de los bugs visuales (como el desfase en mobile o la sombra cruzada entre userToken e iaToken).
- **Qué mejorar: Intentar resolver primero la estructura de estado y el posicionamiento por mi cuenta en ejercicios cortos antes de consultar soluciones.

## Autor

- Sitio web - [Gastón Estévez] https://portfolio-gaston-estevez.vercel.app/
- Frontend Mentor - [@GastonEE01] https://www.frontendmentor.io/profile/GastonEE01
