# Portafolio Web — Johan Prado

Sitio web personal y portafolio profesional de **Johan Prado**, Diseñador Gráfico y Desarrollador Front-End. Muestra mi perfil profesional, habilidades técnicas, servicios de diseño/desarrollo web, proyectos destacados y canales de contacto directo.

## Tecnologías principales

- **React 18**
- **Vite** (entorno de desarrollo y empaquetado para producción)
- **Material-UI (`@material-ui/core` / `@material-ui/lab`)**
- **React Scroll** (`react-scroll`) para navegación fluida entre secciones
- **React Elastic Carousel** (`react-elastic-carousel`) para el carrusel de habilidades
- **CSS3 personalizado** con diseño responsivo y efectos parallax

## Estructura del proyecto

```text
├── public/                 # Recursos públicos estáticos
├── src/
│   ├── components/         # Secciones y componentes de la interfaz
│   │   ├── icons/          # Íconos SVG personalizados
│   │   ├── About.jsx       # Sección "Sobre Mí" y descarga de CV
│   │   ├── Contact.jsx     # Información y enlaces de contacto
│   │   ├── Experiencia.jsx # Línea de tiempo de experiencia
│   │   ├── Footer.jsx      # Pie de página
│   │   ├── Hero.jsx        # Cabecera principal con efecto máquina de escribir
│   │   ├── MyWork.jsx      # Galería de proyectos / portafolio
│   │   ├── Navbar.jsx      # Barra de navegación y menú lateral móvil
│   │   ├── Services.jsx    # Tarjetas de servicios ofrecidos
│   │   └── Skill.jsx       # Carruseles de herramientas y tecnologías
│   ├── img/                # Imágenes, logotipos, ilustraciones y CV en PDF
│   ├── App.css             # Estilos globales, animaciones y media queries
│   ├── App.jsx             # Componente raíz y composición de secciones
│   ├── index.css           # Reseteo base y tipografía del body
│   └── main.jsx            # Punto de entrada de React con Vite
├── index.html              # Plantilla HTML principal de Vite
├── package.json            # Dependencias y scripts del proyecto
└── vite.config.js          # Configuración de Vite

Instalación y uso local

1. Clonar el repositorio:

    git clone [https://github.com/japdz83/Portafolio.git](https://github.com/japdz83/Portafolio.git)
    cd Portafolio

2. Instalar dependencias:

    npm install

3. Iniciar el servidor de desarrollo:

    npm run dev

La aplicación estará disponible por defecto en http://localhost:5173.

Scripts disponibles

    npm run dev — Inicia el servidor de desarrollo de Vite con recarga rápida (HMR).

    npm run build — Genera la compilación optimizada para producción en la carpeta dist/.

    npm run preview — Previsualiza localmente la build de producción generada en dist/.

Contacto

    Correo: japdz83@gmail.com

    LinkedIn: Johan Prado

    GitHub: @japdz83

```
