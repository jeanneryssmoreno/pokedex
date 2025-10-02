# 🔥 Pokédex Moderna - React App

Una aplicación Pokédex moderna y elegante construida con React, que ofrece una experiencia visual impresionante con efectos glassmorphism, animaciones 3D y un diseño completamente responsive.

![Pokédex Preview](https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.4.20-purple?style=for-the-badge&logo=vite)
![CSS3](https://img.shields.io/badge/CSS3-Modern-orange?style=for-the-badge&logo=css3)

## ✨ Características Principales

### 🎨 Diseño Moderno
- **Glassmorphism UI**: Efectos de cristal con blur y transparencias
- **Animaciones 3D**: Rotaciones y elevaciones en hover
- **Tema Dual**: Modo claro y oscuro con transiciones suaves
- **Responsive Design**: Adaptable a todos los dispositivos

### 🔍 Funcionalidades Avanzadas
- **Búsqueda Inteligente**: Busca Pokémon por nombre en tiempo real
- **Filtros Múltiples**: Por tipo, generación y favoritos
- **Sistema de Favoritos**: Guarda tus Pokémon preferidos (localStorage)
- **Detalle Completo**: Estadísticas, movimientos e información detallada
- **Navegación Fluida**: Routing con React Router

### 🚀 Rendimiento Optimizado
- **Lazy Loading**: Carga de imágenes optimizada
- **Estados de Carga**: Skeletons y spinners elegantes
- **Manejo de Errores**: Fallbacks y reintentos automáticos
- **Persistencia Local**: Favoritos guardados localmente

## 🛠️ Tecnologías Utilizadas

- **Frontend**: React 18.2.0 con Hooks
- **Build Tool**: Vite 5.4.20
- **Routing**: React Router DOM
- **Styling**: CSS3 moderno con variables CSS
- **API**: PokéAPI (https://pokeapi.co/)
- **Icons**: Emojis nativos para mejor rendimiento

## 📦 Instalación y Configuración

### Prerrequisitos
- Node.js 16+ 
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/jeanneryssmoreno/pokedex.git
   cd pokedex
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   # o
   yarn install
   ```

3. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   # o
   yarn dev
   ```

4. **Construir para producción**
   ```bash
   npm run build
   # o
   yarn build
   ```

## 🎯 Uso de la Aplicación

### Navegación Principal
- **Inicio**: Lista completa de Pokémon con paginación
- **Búsqueda**: Escribe el nombre para filtrar instantáneamente
- **Filtros**: Usa los selectores para filtrar por tipo y generación
- **Favoritos**: Haz clic en la estrella para guardar Pokémon

### Detalle del Pokémon
- **Estadísticas**: Visualización de stats con barras animadas
- **Movimientos**: Lista de movimientos principales
- **Información**: Altura, peso, experiencia base y más
- **Navegación**: Botón de retorno y navegación fluida

### Características Especiales
- **Tema Dinámico**: Botón flotante para cambiar entre claro/oscuro
- **Persistencia**: Los favoritos se guardan automáticamente
- **Responsive**: Funciona perfectamente en móviles y tablets

## 🏗️ Estructura del Proyecto

```
src/
├── components/
│   ├── common/
│   │   ├── FilterPanel/     # Panel de filtros avanzados
│   │   └── SearchBar/       # Barra de búsqueda
│   └── pokemon/
│       ├── PokemonCard/     # Tarjeta individual de Pokémon
│       ├── PokemonDetail/   # Vista detallada del Pokémon
│       └── PokemonList/     # Lista principal de Pokémon
├── hooks/
│   ├── useFavorites.jsx     # Lógica de favoritos
│   └── usePokemon.jsx       # Lógica de datos de Pokémon
├── services/
│   └── pokemonApi.js        # Servicios de API
├── assets/                  # Recursos estáticos
└── styles/                  # Estilos globales
```

## 🎨 Características de Diseño

### Efectos Visuales
- **Glassmorphism**: `backdrop-filter: blur()` para efectos de cristal
- **Animaciones CSS**: Transiciones suaves con `cubic-bezier`
- **Gradientes Dinámicos**: Colores basados en tipos de Pokémon
- **Sombras Modernas**: `box-shadow` multicapa para profundidad

### Responsive Breakpoints
- **Desktop**: 1024px+
- **Tablet**: 768px - 1023px
- **Mobile**: 320px - 767px

### Paleta de Colores
- **Primario**: Gradientes azul-púrpura (#667eea → #764ba2)
- **Secundario**: Tonos de gris (#f8fafc, #e2e8f0)
- **Acentos**: Colores específicos por tipo de Pokémon

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Servidor de desarrollo con HMR

# Construcción
npm run build        # Build optimizado para producción
npm run preview      # Vista previa del build de producción

# Linting
npm run lint         # Verificar código con ESLint
```

## 🌟 Características Técnicas Destacadas

### Performance
- **Code Splitting**: Componentes cargados bajo demanda
- **Image Optimization**: Lazy loading y fallbacks
- **Bundle Size**: Optimizado con Vite y tree-shaking

### Accesibilidad
- **Semantic HTML**: Estructura semántica correcta
- **ARIA Labels**: Etiquetas para lectores de pantalla
- **Keyboard Navigation**: Navegación completa por teclado
- **Color Contrast**: Ratios de contraste WCAG AA

### SEO
- **Meta Tags**: Configuración de metadatos
- **Open Graph**: Compartición en redes sociales
- **Structured Data**: Datos estructurados para buscadores

## 🤝 Contribución

¡Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Guías de Contribución
- Sigue las convenciones de código existentes
- Agrega tests para nuevas funcionalidades
- Actualiza la documentación según sea necesario
- Asegúrate de que el build pase sin errores

## 📝 Changelog

### v2.0.0 (Actual)
- ✨ Rediseño completo con glassmorphism
- 🎨 Efectos 3D y animaciones avanzadas
- 📱 Responsive design mejorado
- ⚡ Optimizaciones de rendimiento
- 🔍 Sistema de filtros avanzado

### v1.0.0
- 🚀 Lanzamiento inicial
- 📋 Lista básica de Pokémon
- 🔍 Búsqueda simple
- ❤️ Sistema de favoritos

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

## 👨‍💻 Autor

**Jeanneryss Moreno**
- GitHub: [@jeanneryssmoreno](https://github.com/jeanneryssmoreno)
- Email: jeanneryssmoreno@gmail.com

## 🙏 Agradecimientos

- [PokéAPI](https://pokeapi.co/) por proporcionar los datos de Pokémon
- [React Team](https://reactjs.org/) por el increíble framework
- [Vite](https://vitejs.dev/) por las herramientas de desarrollo
- Comunidad de desarrolladores por la inspiración y feedback

---

⭐ **¡Si te gusta este proyecto, no olvides darle una estrella!** ⭐

![Made with Love](https://img.shields.io/badge/Made%20with-❤️-red?style=for-the-badge)
