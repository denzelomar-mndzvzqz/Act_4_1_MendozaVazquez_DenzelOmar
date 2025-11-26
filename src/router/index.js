// Importación del core del router y las vistas utilizadas en la app
import { createRouter, createWebHistory } from 'vue-router';
import DashboardView from '../views/DashboardView.vue';
import TutorSearchView from '../views/TutorSearchView.vue';
import AvailabilityCalendarView from '../views/AvailabilityCalendarView.vue';
import ScheduleFormView from '../views/ScheduleFormView.vue';
import AppointmentSummaryView from '../views/AppointmentSummaryView.vue';
import TutorsView from '../views/TutorsView.vue';

// Definición del arreglo de rutas disponibles en la aplicación
const routes = [
  // Página principal del dashboard
  { path: '/', name: 'dashboard', component: DashboardView },
  // Página para buscar tutores
  { path: '/tutors', name: 'tutors', component: TutorSearchView },
  // Vista para elegir fecha y hora
  { path: '/calendar', name: 'calendar', component: AvailabilityCalendarView },
  // Formulario para ingresar datos del estudiante
  { path: '/schedule', name: 'schedule', component: ScheduleFormView },
  // Resumen de la cita (posiblemente en desuso según confirm view)
  { path: '/summary', name: 'summary', component: AppointmentSummaryView },
  { path: '/tutors', name: 'tutors', component: TutorsView },
  // Ruta final de confirmación de cita (lazy loaded por eficiencia)
  {
    path: '/',
    name: 'dashboard',
    component: DashboardView,
  },
  {
    path: '/tutors',
    name: 'tutors',
    component: TutorsView,
  },
  {
    path: '/calendar',
    name: 'calendar',
    component: AvailabilityCalendarView,
  },
  {
    path: "/confirm",
    name: "confirm",
    component: () => import("../views/ConfirmView.vue")
  }  
];

// Creación del router con historial HTML5 (URLs limpias)
export default createRouter({
  history: createWebHistory(),
  routes,
});
