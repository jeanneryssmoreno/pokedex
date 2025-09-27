# Gitflow del Proyecto Pokédex

## 🌳 Estructura de Ramas

### Ramas Principales
- **master**: Código estable y listo para producción
- **develop**: Rama de integración para desarrollo activo

### Ramas de Características
Cada feature se desarrolla en su propia rama siguiendo el patrón:
`feature/nombre-descriptivo`

## 📋 Proceso de Desarrollo

### 1. Crear Feature Branch
```bash
git checkout develop
git pull origin develop
git checkout -b feature/nombre-feature
```

### 2. Desarrollar Feature
- Hacer commits frecuentes y descriptivos
- Seguir convenciones de commit semántico
- Mantener el código limpio y documentado

### 3. Validar Feature ANTES de Push
```bash
# OBLIGATORIO: Probar funcionamiento antes de push
npm run dev
# Verificar que todo funciona correctamente en el navegador
# Revisar responsive design y funcionalidades
```

### 4. Finalizar Feature
```bash
git checkout develop
git pull origin develop
git merge feature/nombre-feature

# OBLIGATORIO: Validar integración post-merge
npm run dev
# Verificar que la integración con otros features funciona correctamente
# Probar que no hay conflictos o regresiones

git branch -d feature/nombre-feature
```

### 5. Release a Producción
```bash
git checkout master
git merge develop
git tag -a v1.0.0 -m "Release version 1.0.0"
```

## 🎯 Convenciones de Commit
- `feat:` Nueva funcionalidad
- `fix:` Corrección de bug
- `docs:` Cambios en documentación
- `style:` Cambios de formato (espacios, punto y coma, etc.)
- `refactor:` Refactorización de código
- `test:` Añadir o modificar tests
- `chore:` Cambios en build, dependencias, etc.

## 📝 Checklist antes de Merge
- [ ] Feature completamente implementada
- [ ] Código revisado y limpio
- [ ] **🚀 EJECUTAR `npm run dev` y probar funcionamiento completo**
- [ ] Tests pasando (si aplica)
- [ ] Documentación actualizada
- [ ] Responsive design verificado
- [ ] Estados de error manejados

## 🔍 Checklist POST-Merge en Develop
- [ ] **🚀 EJECUTAR `npm run dev` en develop**
- [ ] Verificar integración con features existentes
- [ ] Probar flujos completos de la aplicación
- [ ] Validar que no hay regresiones
- [ ] Confirmar que todos los features funcionan juntos
