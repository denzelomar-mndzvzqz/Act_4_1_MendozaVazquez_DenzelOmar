# Sistema Web de Agenda de Tutorías Académicas – Vue 3

Proyecto académico desarrollado para la materia **Diseño de Interfaces**, cuyo objetivo es
simular un sistema web donde estudiantes universitarios pueden agendar tutorías académicas
de manera sencilla e intuitiva.

El desarrollo se realizó con **Vue 3**, **Composition API**, **Vue Router** y se ejecuta en
StackBlitz, sin necesidad de instalaciones locales.

---

## Objetivos del proyecto

- Diseñar componentes web reutilizables, escalables y documentados.
- Representar un flujo de navegación funcional dentro de un sistema realista.
- Mantener una arquitectura modular, clara y mantenible.
- Implementar un prototipo navegable alineado a un diseño de referencia en Figma.

---

## Flujo de navegación implementado

1. **Dashboard del estudiante**
2. **Selección de materia**
3. **Búsqueda de tutores**
4. **Calendario de disponibilidad**
5. **Formulario de datos**
6. **Confirmación de tutoría agendada**

Cada paso está desarrollado como una vista independiente dentro del router.

---

## Estructura del proyecto

src/
├─ components/
│ ├─ base/ → componentes reutilizables (Button, Card, Select, etc.)
│ ├─ layout/ → estructura visual (Sidebar, AppPage, Header)
│ └─ tutors/ → componentes específicos (TutorCard, TutorFilters)
├─ views/ → páginas del sistema
├─ router/ → configuración de rutas
└─ App.vue → layout raíz


---

## Cómo ejecutarlo

1. Abrir el proyecto en StackBlitz
2. Ejecutar el servidor automático de Vue
3. Ingresar a la URL generada
4. Navegar usando el sidebar

*No requiere instalaciones adicionales*

---

## Componentes clave

| Componente | Descripción |
|-----------|--------------|
| `TutorCard.vue` | Representa visualmente un tutor |
| `TutorFilters.vue` | Filtra búsqueda por materia, nombre o texto |
| `SubjectSelect.vue` | Selección inicial de materia |
| `CalendarView.vue` | Selección de fecha y horario |
| `ScheduleFormView.vue` | Captura datos del estudiante |
| `ConfirmView.vue` | Estado final del flujo |
| `Sidebar.vue` | Navegación principal |

---

## Responsividad

Todos los componentes fueron diseñados con flexbox y valores relativos, permitiendo un
funcionamiento correcto en distintos tamaños de pantalla.

---

## Decisiones de diseño

- Uso de componentes pequeños y especializados.
- Comunicación entre vistas mediante **query params**, dado que no existe backend.
- Estilos encapsulados mediante `scoped`.
- Nombres de archivos y rutas autoexplicativos.

---

## Limitaciones conocidas

- No existe almacenamiento real de citas.
- Disponibilidad de tutores no proviene de una API.
- Gestión de usuarios no implementada.

---

## Autoría

Proyecto realizado por **Denzel Omar Mendoza Vázquez**, para el curso de **Diseño de Interfaces**, 2025.

---

## Estado del proyecto

- Entregable completo  
- Flujo navegable  
- Código documentado y modular  

---