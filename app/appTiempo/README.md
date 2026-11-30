# Frontend Mentor - Weather app

![Design preview for the Weather app coding challenge](./preview.jpg)

## Bienvenido! 👋

Gracias por echar un vistazo a este desafío de programación.

[Frontend Mentor](https://www.frontendmentor.io) Los desafíos de Frontend Mentor te ayudan a mejorar tus habilidades de programación mediante la creación de proyectos realistas.

*Para realizar este desafío, necesitas tener un buen dominio de HTML, CSS y JavaScript**

## El desafío

Crea una aplicación meteorológica utilizando la API de [Open-Meteo API](https://open-meteo.com/) y logra que su apariencia sea lo más fiel posible al diseño original.

Puedes utilizar las herramientas que prefieras para completar el desafío; así que, si hay algo que te gustaría practicar, ¡no dudes en ponerlo en práctica!

Los usuarios deberían poder:

- Buscar información meteorológica introduciendo una ubicación en la barra de búsqueda.
- Consultar las condiciones meteorológicas actuales, incluyendo la temperatura, un icono representativo del tiempo y detalles de la ubicación.
- Ver métricas adicionales, como la temperatura de «sensación térmica», el porcentaje de humedad, la velocidad del viento y los niveles de precipitación.
- Consultar una previsión meteorológica para los próximos 7 días, con temperaturas máximas y mínimas diarias e iconos representativos.
- Ver una previsión por horas que muestre los cambios de temperatura a lo largo del día.
- Cambiar entre distintos días de la semana mediante el selector de días en la sección de previsión por horas.
- Alternar entre unidades de medida imperiales y métricas a través de un menú desplegable.
- Visualizar una interfaz adaptada de forma óptima al tamaño de pantalla de su dispositivo.
- Ver los estados de «hover» (al pasar el cursor) y «focus» (al enfocar) en todos los elementos interactivos de la página.

## Empezando

### Qué incluye

Tu tarea consiste en desarrollar el proyecto siguiendo los diseños que se encuentran en la carpeta `/design`. Encontrarás versiones del diseño tanto para dispositivos móviles como para escritorio.

**En tu descarga:**
- Diseños para móviles y escritorio (formato JPG)
- Todos los recursos necesarios en la carpeta `/assets`
- Archivos de fuentes variables y estáticas (o enlace a Google Fonts)
- `style-guide.md` con colores, tipografías y otras especificaciones de diseño

**Want more accurate builds?** The designs are in JPG static format, which means you'll need to use your best judgment for styles such as `font-size`, `padding`, and `margin`. If you'd like the Figma design file to help build a more accurate solution faster, you can [subscribe as a PRO member](https://www.frontendmentor.io/pro).

### Configuración de la API

Este proyecto utiliza la [API de Open-Meteo](https://open-meteo.com/) para obtener datos meteorológicos

**¡Buenas noticias!** Open-Meteo es totalmente gratuito y no requiere una clave de API. Puedes empezar a realizar peticiones de inmediato.

- **API Documentation:** [https://open-meteo.com/en/docs](https://open-meteo.com/en/docs)
- **Sin límites** de tasa para un uso personal razonable
- Ejemplo de punto final: `https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current_weather=true`

Consulta su documentación para conocer todos los parámetros meteorológicos disponibles y las opciones de búsqueda por ubicación.

## Uso de asistentes de programación basados ​​en IA

Hemos incluido dos archivos para ayudarte si utilizas asistentes de programación basados ​​en IA (como Claude, GitHub Copilot, Cursor, etc.) mientras trabajas en este desafío:

- `AGENTS.md` — Contiene instrucciones detalladas para los asistentes de IA sobre cómo ayudarte con este desafío. El contenido está adaptado al nivel de dificultad del reto, de modo que la IA te ofrecerá una orientación adecuada a tu etapa de aprendizaje: brindará más apoyo en los desafíos para principiantes y fomentará una mayor autonomía en los de nivel avanzado.
- `CLAUDE.md` - Un archivo de referencia que dirige a las herramientas basadas en Claude hacia las instrucciones contenidas en `AGENTS.md`.

**Cómo utilizarlos:** ¡No tienes que hacer nada! La mayoría de las herramientas de programación basadas en IA detectan estos archivos automáticamente. La IA los leerá y ajustará su comportamiento para convertirse en un mejor compañero de aprendizaje: te orientará hacia las soluciones en lugar de limitarse a darte las respuestas.

**Nota:** Estos archivos están diseñados para ayudarte a *aprender*, no para hacer el trabajo por ti. La IA tiene instrucciones de plantear preguntas, ofrecer pistas y explicar conceptos, en lugar de proporcionar soluciones completas.

## Desarrollo de tu proyecto

Siéntete libre de utilizar cualquier flujo de trabajo con el que te sientas a gusto. A continuación, se presenta un proceso sugerido; no obstante, no es obligatorio seguir estos pasos:

1. Initialize your project as a public repository on [GitHub](https://github.com/). Creating a repo will make it easier to share your code with the community if you need help. If you're not sure how to do this, [have a read-through of this Try Git resource](https://try.github.io/).
2. Configure your repository to publish your code to a web address. This will also be useful if you need some help during a challenge as you can share the URL for your project with your repo URL. There are a number of ways to do this, and we provide some recommendations below.
3. Look through the designs to start planning out how you'll tackle the project. This step is crucial to help you think ahead for CSS classes to create reusable styles.
4. Before adding any styles, structure your content with HTML. Writing your HTML first can help focus your attention on creating well-structured content.
5. Write out the base styles for your project, including general content styles, such as `font-family` and `font-size`.
6. Start adding styles to the top of the page and work down. Only move on to the next section once you're happy you've completed the area you're working on.

### Want some support on the challenge?

[Join our community](https://www.frontendmentor.io/community) and ask questions in the **#help** channel.

## Deploying your project

As mentioned above, there are many ways to host your project for free. Our recommended hosts are:

- [GitHub Pages](https://pages.github.com/)
- [Vercel](https://vercel.com/)
- [Netlify](https://www.netlify.com/)

You can host your site using one of these solutions or any of our other trusted providers. [Read more about our recommended and trusted hosts](https://www.frontendmentor.io/guides/hosting-your-solution).

## Submitting your solution

Submit your solution on the platform for the rest of the community to see. Follow our ["Complete guide to submitting solutions"](https://www.frontendmentor.io/guides/how-to-submit-solutions) for tips on how to do this.

Remember, if you're looking for feedback on your solution, be sure to ask questions when submitting it. The more specific and detailed you are with your questions, the higher the chance you'll get valuable feedback from the community.

**We strongly recommend overwriting this `README.md` with a custom one.** We've provided a template inside the [`README-template.md`](./README-template.md) file in this starter code. The template provides a guide for what to add. A custom `README` will help you explain your project and reflect on your learnings.

## Sharing your solution

There are multiple places you can share your solution:

1. Submit it on the platform and share your solution page in the **#finished-projects** channel of our [community](https://www.frontendmentor.io/community)
2. Share on [X (formerly Twitter)](https://x.com/frontendmentor) and mention **@frontendmentor**, including the repo and live URLs in your post. We'd love to take a look at what you've built and help share it around.
3. Share your solution on [LinkedIn](https://www.linkedin.com/company/frontend-mentor/).
4. Blog about your experience building your project. Writing about your workflow, technical choices, and talking through your code is a brilliant way to reinforce what you've learned. Great platforms to write on are [dev.to](https://dev.to/), [Hashnode](https://hashnode.com/), and [CodeNewbie](https://community.codenewbie.org/).

## Got feedback for us?

We love receiving feedback! We're always looking to improve our challenges and our platform. So if you have anything you'd like to mention, please email hi[at]frontendmentor[dot]io.

**This challenge is completely free. Please share it with anyone who will find it useful for practice.**

**Have fun building!** 🚀
