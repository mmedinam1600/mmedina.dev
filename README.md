# 🚀 Miguel Medina - Landing Page Personal

Una landing page moderna y profesional desarrollada con Next.js 15, TailwindCSS y Framer Motion, diseñada para mostrar mi experiencia como Backend Developer.

## ✨ Características

- **🎨 Diseño Moderno**: Paleta de colores verde con tema oscuro, minimalista y profesional
- **📱 Totalmente Responsive**: Optimizado para todos los dispositivos con menú hamburguesa
- **🌍 Internacionalización**: Soporte completo para español e inglés
- **⚡ Animaciones Suaves**: Animaciones con Framer Motion y scroll reveal
- **♿ Accesible**: Cumple con estándares de accesibilidad web
- **🔍 SEO Optimizado**: Metadatos completos, OpenGraph y Twitter Cards
- **🎯 Performance**: Optimizado para velocidad y Core Web Vitals

## 🛠️ Tecnologías Utilizadas

- **Next.js 15** - Framework de React con App Router
- **TailwindCSS 4** - Framework de CSS utility-first
- **Framer Motion** - Librería de animaciones
- **next-intl** - Internacionalización
- **Lucide React** - Iconos modernos
- **TypeScript** - Tipado estático

## 🚀 Instalación y Uso

### Prerrequisitos

- Node.js 18+ 
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/mmedina-landing.git

# Navegar al directorio
cd mmedina-landing

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

### Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Construcción para producción
npm run build

# Iniciar servidor de producción
npm run start
```

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── [locale]/
│   │   └── page.tsx          # Página principal
│   ├── globals.css           # Estilos globales
│   └── layout.tsx            # Layout principal con SEO
├── components/
│   ├── sections/             # Componentes de secciones
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   └── Contact.tsx
│   └── ui/                   # Componentes de UI
│       └── Header.tsx
├── i18n/
│   └── messages/             # Archivos de traducción
│       ├── es.json
│       └── en.json
└── lib/
    └── animations.ts         # Utilidades de animación
```

## 🎨 Personalización

### Colores

La paleta de colores se puede personalizar en `src/app/globals.css`:

```css
:root {
  --primary: #10b981;        /* Verde principal */
  --primary-dark: #059669;   /* Verde oscuro */
  --background: #111827;     /* Fondo oscuro */
  --foreground: #f9fafb;     /* Texto principal */
}
```

### Contenido

1. **Traducciones**: Edita los archivos en `src/i18n/messages/`
2. **Información personal**: Actualiza los datos en los archivos de traducción
3. **Proyectos**: Modifica la información en `Projects.tsx`
4. **Experiencia**: Actualiza los datos en `Experience.tsx`

### SEO

Configura los metadatos en `src/app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "Tu Título Personalizado",
  description: "Tu descripción personalizada",
  // ... más configuraciones
};
```

## 🌐 Despliegue

### Vercel (Recomendado)

1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno si es necesario
3. Despliega automáticamente

### Otras Plataformas

```bash
# Construir para producción
npm run build

# Los archivos estáticos estarán en .next/
```

## 📱 Responsive Design

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## ♿ Accesibilidad

- Navegación por teclado
- Contraste adecuado (WCAG AA)
- Textos alternativos en imágenes
- Estructura semántica HTML
- Focus indicators visibles

## 🔧 Configuración de Desarrollo

### Variables de Entorno

Crea un archivo `.env.local`:

```env
# URLs de tus perfiles
NEXT_PUBLIC_LINKEDIN_URL=https://linkedin.com/in/tu-perfil
NEXT_PUBLIC_GITHUB_URL=https://github.com/tu-usuario
NEXT_PUBLIC_EMAIL=tu-email@ejemplo.com
```

### Linting y Formateo

```bash
# Verificar errores de linting
npm run lint

# Formatear código
npm run format
```

## 📈 Performance

- **Lighthouse Score**: 95+ en todas las métricas
- **Core Web Vitals**: Optimizado
- **Bundle Size**: Minimizado con tree-shaking
- **Images**: Optimización automática con Next.js

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 📞 Contacto

**Miguel Angel Medina Martinez**
- Email: mmedinam1600@gmail.com
- LinkedIn: [linkedin.com/in/miguel-medina-dev](https://linkedin.com/in/miguel-medina-dev)
- GitHub: [github.com/miguel-medina-dev](https://github.com/miguel-medina-dev)

---

⭐ ¡Si te gusta este proyecto, no olvides darle una estrella!