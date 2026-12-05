# Frontend Mentor - Shortly URL shortening API Challenge solution

This is a solution to the [Shortly URL shortening API Challenge challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/url-shortening-api-landing-page-2ce3ob-G). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

**Nota: Elimina esta nota y actualiza el índice en función de las secciones que conserves.**

## Descripción general

### El desafío

Los usuarios deberían poder:

- Visualizar la disposición óptima del sitio según el tamaño de pantalla de su dispositivo
- Acortar cualquier URL válida
- Ver una lista de sus enlaces acortados, incluso después de actualizar el navegador
- Copiar el enlace acortado al portapapeles con un solo clic
- Recibir un mensaje de error al enviar el formulario si:
  - El campo de entrada está vacío

### Captura de pantalla

## Desktop

<img width="2880" height="1648" alt="Desktop1" src="https://github.com/user-attachments/assets/2d62b7c2-064b-49a3-83c4-3982ddb76cf9" />
<img width="2872" height="1648" alt="Desktop2" src="https://github.com/user-attachments/assets/8beb6c42-efa0-4fba-bade-ee0c34d0626f" />
<img width="2872" height="1648" alt="Desktop3" src="https://github.com/user-attachments/assets/0faca163-235c-4213-8b01-6c4a4aa9dcc7" />

## Mobile

<img width="750" height="1648" alt="Mobile1" src="https://github.com/user-attachments/assets/745ab107-0163-4117-8b8a-81de763cad6c" />
<img width="750" height="1648" alt="Mobile2" src="https://github.com/user-attachments/assets/8ffab567-c630-4a0e-ba27-adf057094fcd" />
<img width="750" height="1648" alt="Mobile3" src="https://github.com/user-attachments/assets/c2ad5ee1-a6e8-47b4-a6a9-52723855b336" />
<img width="750" height="1648" alt="Mobile4" src="https://github.com/user-attachments/assets/5f5d86f2-9f09-402d-9da1-7e291f209f70" />
<img width="750" height="1648" alt="Mobile5" src="https://github.com/user-attachments/assets/90fc7e4e-196e-4739-9d79-58bfb1977d26" />
<img width="750" height="1648" alt="Mobile6" src="https://github.com/user-attachments/assets/c5371624-fa07-4970-8a85-b774a29e62d2" />
<img width="750" height="1648" alt="Mobile7" src="https://github.com/user-attachments/assets/673257fe-236d-4d6d-a9d6-4426d8177977" />

### Links

- URL de la solución: https://github.com/GastonEE01/frontendMentor/tree/main/app/acortadorURL
- URL del sitio en vivo: https://frontend-mentor-eight-chi.vercel.app/acortadorURL

## Mi proceso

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

Al desarrollar este proyecto con Next.js, TypeScript y Material UI, pude reforzar varios conceptos clave del desarrollo frontend:

- **Persistencia de datos con `localStorage` y `useEffect`:** Aprendí a sincronizar el estado de React con el almacenamiento del navegador para que el historial de enlaces no se pierda al recargar la página (F5), teniendo en cuenta el renderizado del servidor en Next.js.
- **Manejo de estado individual en listas dinámicas:** Resolví cómo cambiar el texto y el color de fondo únicamente en el botón presionado dentro de una lista (`.map()`), guardando la URL seleccionada en un estado independiente en lugar de afectar a todos los botones a la vez.
- **Personalización y diseño responsivo con Material UI (`sx`):** Practiqué el uso de breakpoints (`xs`, `md`), selectores anidados (`&:hover` y clases internas de `TextField`) y propiedades de Flexbox (`stretch`, `textOverflow: 'ellipsis'`) para evitar desbordes de enlaces largos en pantallas móviles.
- **Route Handlers en Next.js y API del portapapeles:** Creé un endpoint interno (`/acortadorURL/api`) para consumir la API externa sin problemas de CORS y utilicé `navigator.clipboard.writeText()` para copiar las URLs acortadas con un clic.

Algunos fragmentos de código que destaco de este proyecto:

```tsx
// Persistencia del historial de enlaces en localStorage
useEffect(() => {
  const urlsGuardadas = localStorage.getItem("listaUrl");
  if (urlsGuardadas) {
    setListaUrl(JSON.parse(urlsGuardadas));
  }
}, []);
```

```tsx
// Control individual del estado de copiado y estilos dinámicos en MUI
const isCopied = copiedUrl === urls.corta;

<Button
  variant="contained"
  onClick={() => handleCopyUrl(urls.corta)}
  sx={{
    backgroundColor: isCopied ? colors.Purple : colors.Blue,
    "&:hover": {
      backgroundColor: isCopied ? colors.Purple : "hsl(180, 55%, 75%)",
    },
  }}
>
  {isCopied ? "Copied!" : "Copy"}
</Button>
```

### Desarrollo continuo

### Desarrollo continuo

En futuros proyectos quiero seguir profundizando y perfeccionando los siguientes aspectos:

- **Integración de Material UI con Next.js (App Router):** Seguir practicando la configuración de librerías de estilos en entornos con renderizado del lado del servidor (SSR) para manejar correctamente la hidratación y evitar conflictos entre el servidor y el cliente.

- **Manejo de estados y hooks en React:** Ganar más fluidez en la gestión de estados complejos (como la actualización de listas dinámicas y estados individuales por elemento) y adaptarme a las buenas prácticas y reglas modernas de React 19 respecto al uso de `useEffect`.

- **Arquitectura y diseño responsivo:** Continuar mejorando la estructura de componentes reutilizables y el uso avanzado de Flexbox y breakpoints en MUI para lograr interfaces más limpias y adaptables a cualquier pantalla desde el primer momento.

### Recursos útiles

- [Documentación de Material UI - The `sx` prop](https://mui.com) - Me sirvió para entender cómo aplicar selectores anidados, estados `&:hover` y diseño responsivo con breakpoints directamente en los componentes.
- [Documentación de Next.js - Route Handlers](https://nextjs.org) - Me ayudó a crear el endpoint interno (`/api`) para consumir la API externa de acortamiento de URLs.
- [Documentación de React - You Might Not Need an Effect](https://react.dev) - Referencia clave para entender cómo sincronizar el estado con sistemas externos (`localStorage`) y manejar eventos correctamente en React.


### Colaboración con IA

Durante este proyecto utilicé **Gemini** como asistente de desarrollo para desbloquear problemas puntuales y reforzar buenas prácticas:

- **Depuración y resolución de errores:** Me ayudó a identificar y solucionar errores de sintaxis en JSX, problemas de rutas (`404`) al organizar los *Route Handlers* en Next.js y advertencias de hidratación con Material UI.
- **Lógica de React y persistencia:** Lo empleé para repasar el manejo de estados individuales dentro de listas dinámicas (`.map()`), la integración con la API del portapapeles (`navigator.clipboard`) y la sincronización con `localStorage` mediante `useEffect`.
- **Maquetación responsiva:** Me sirvió como guía para ajustar propiedades de Flexbox (`stretch`, `textOverflow`) en Material UI y adaptar las tarjetas de resultados de escritorio a dispositivos móviles.

## Autor

- Sitio web - [Gastón Estévez] https://portfolio-gaston-estevez.vercel.app/
- Frontend Mentor - [@GastonEE01] https://www.frontendmentor.io/profile/GastonEE01

**Nota: Elimina esta nota y añade, elimina o edita las líneas anteriores según los enlaces que desees compartir.**
