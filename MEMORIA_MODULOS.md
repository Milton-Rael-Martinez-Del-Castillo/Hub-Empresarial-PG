# MEMORIA DE MÓDULOS — HUB EMPRESARIAL UNIVALLE

Documento técnico que describe qué hace realmente cada módulo desarrollado en el proyecto,
basado en el código fuente implementado. Sirve de base para la descripción del sistema en la
documentación (memoria de ingeniería).

**Alcance de desarrollo propio:** Hub Empresarial, Módulo UMA, Módulo NAE, Módulo Incuvalab.
**Solo integración externa:** Módulo Crowdfunding (plataforma externa previamente desarrollada,
el proyecto únicamente la enlaza y redirige, no la documenta como desarrollo propio).

---

## 1. VISIÓN GENERAL DEL SISTEMA

| Componente | Tecnología | Puerto | Desarrollo |
|---|---|---|---|
| Hub Empresarial (Frontend) | React + TypeScript + Vite + Tailwind | 8080 | Propio |
| Hub Empresarial (Backend) | Node.js + Express 5 + MySQL | 8083 | Propio |
| Incuvalab Frontend | React + JSX + Vite + Tailwind | 8081 | Propio |
| Incuvalab Backend | Node.js + Express 5 + MySQL | 8000 | Propio |
| Crowdfunding Frontend | React + JSX + Vite | 8082 | Externo (integración) |
| Crowdfunding Backend | Node.js + Express 4 + MySQL | 4001 (contenedor 4000) | Externo (integración) |

Arquitectura: cliente/servidor modular, API REST, contenerización con Docker (docker-compose con
7 servicios: `hub-frontend`, `hub-backend`, `hub-db`, `incuvalab-frontend`, `incuvalab-backend`,
`crowdfunding-frontend` y `crowdfunding-backend`) sobre la red `hub-network`, con tres bases MySQL
independientes (Hub, Incuvalab y Crowdfunding).

---

## 2. MÓDULO HUB EMPRESARIAL (PRINCIPAL) — desarrollo propio

**Función:** Página central del sistema. Actúa como integrador y navegador de los distintos
módulos (UMA, NAE, Incuvalab y Crowdfunding), y como panel de administración de las solicitudes
captadas por el Hub.

### 2.1 Funcionalidades implementadas

| Funcionalidad | Descripción |
|---|---|
| Página central de navegación | Menú superior con accesos a los módulos |
| Tarjetas de acceso a módulos | 4 tarjetas en el inicio (Incuvalab, UMA, NAE, Crowdfunding) |
| Enlace a incubación Incuvalab | Redirige a la aplicación Incuvalab (puerto 8081) |
| Enlace a crowdfunding | Redirige a la plataforma externa de crowdfunding (puerto 8082) |
| Módulo UMA | Página informativa con carrusel de casos de éxito y formulario de solicitud (detalle en sección 3) |
| Módulo NAE | Página con carrusel de casos de éxito y formulario de asesoría (detalle en sección 4) |
| Autenticación de administrador | `POST /api/hub/login` con bcrypt y JWT; token en `hub_token` |
| Panel de administración | `/admin` con pestañas Solicitudes NAE, Solicitudes UMA, Casos de Éxito NAE, Casos de Éxito UMA, Mentores (Incuvalab) y Proyectos (Crowdfunding) |
| Persistencia de solicitudes | NAE y UMA se guardan en la base MySQL del Hub |
| Gestión de carruseles | Alta, edición y eliminación de casos de éxito NAE y UMA desde el panel |
| Vistas de integración | Consulta de solo lectura a mentores de Incuvalab y proyectos de Crowdfunding |
| Sección de estadísticas | Datos ilustrativos (40+ startups, 150+ mentores, etc.), contenido decorativo |

### 2.2 Componentes del Hub

| Componente | Ruta | Contenido |
|---|---|---|
| Home | `/` | Hero, 4 tarjetas de módulos, estadísticas |
| Incuvalab | `/incuvalab` | Página informativa con enlace a la app Incuvalab (8081) |
| UMA | `/uma` | Carrusel dinámico y formulario de solicitud (sección 3) |
| NAE | `/nae` | Carrusel dinámico y formulario de asesoría (sección 4) |
| Crowdfunding | `/crowdfunding` | Página informativa con enlace a la plataforma externa (8082) |
| Login de administrador | `/admin/login` | Formulario de acceso al panel del Hub |
| Panel de administración | `/admin` | Panel protegido por `ProtectedAdmin` (token JWT) |

### 2.3 Nota técnica
El Hub-Frontend es una SPA servida por nginx que consume su propio backend Express 5 en el puerto
8083, con base de datos MySQL independiente. Las páginas UMA y NAE siguen dentro de la SPA, pero
sus formularios ya persisten en el backend; los carruseles se alimentan de las tablas
`nae_casos_exito` y `uma_casos_exito`. La navegación a Incuvalab y Crowdfunding se realiza mediante
enlaces externos. El backend crea las tablas al iniciar y siembra un administrador por defecto a
partir de las variables `ADMIN_DEFAULT_NAME`, `ADMIN_DEFAULT_EMAIL` y `ADMIN_DEFAULT_PASSWORD`; no
existe registro público de administradores. Los endpoints del panel (`/api/nae/solicitudes`,
`/api/uma/solicitudes`, CRUD de casos NAE/UMA y proxies externos) validan el JWT con el middleware
`auth`.

---

## 3. MÓDULO UMA (Unidad de Desarrollos Tecnológicos) — desarrollo propio

**Función:** Presentar la unidad institucional de desarrollo tecnológico, mostrar casos de éxito
en un carrusel administrable y captar solicitudes de desarrollo mediante un formulario.

### 3.1 Funcionalidades implementadas
- Página informativa con título "UMA", subtítulo "Unidad de Desarrollos Tecnológicos" y texto
  descriptivo del propósito de la unidad.
- Carrusel público de casos de éxito (`GET /api/uma/casos`) con tres tarjetas por página,
  navegación con flechas, contador y puntos indicadores.
- Formulario "Solicitar desarrollo" con nombre, correo y mensaje.
- Persistencia de la solicitud mediante `POST /api/uma/solicitudes` (HTTP 201) en la tabla
  `uma_solicitudes` y mensaje de confirmación en pantalla.
- Enlace de retorno al Hub.

### 3.2 Formulario — datos que registra

| Campo | Tipo | Requerido |
|---|---|---|
| Nombre | texto | Sí |
| Correo electrónico | email | Sí |
| Mensaje | texto | No |

### 3.3 Estado actual (limitaciones)
- El carrusel se alimenta de la tabla `uma_casos_exito`; si está vacía, el backend siembra tres
  casos de ejemplo ("Caso de éxito UMA 1/2/3"). Los casos son independientes de los de NAE.
- El administrador puede crear, editar y eliminar los casos desde la pestaña "Casos de Éxito UMA"
  del panel del Hub, y los cambios se reflejan en la página pública.
- El backend evita duplicados: si ya existe un caso con el mismo título, descripción e imagen,
  responde HTTP 200 con `duplicate: true` y no inserta una fila nueva. El formulario del panel
  también bloquea el doble envío mientras guarda.
- Las solicitudes se listan y eliminan desde el panel del Hub; no existe flujo de respuesta,
  asignación ni cambio de estado.
- El resto del contenido de la página es estático.

---

## 4. MÓDULO NAE (Núcleo de Asesoramiento Empresarial) — desarrollo propio

**Función:** Visualizar casos de éxito de proyectos (carrusel administrable) y captar interesados
mediante un formulario de solicitud de asesoría, fortaleciendo la vinculación entre la comunidad
universitaria y los emprendimientos.

### 4.1 Funcionalidades implementadas

| Funcionalidad | Descripción |
|---|---|
| Título y subtítulo institucional | "NAE — Núcleo de Asesoramiento Empresarial" |
| Carrusel de casos de éxito | Tarjetas obtenidas de `GET /api/nae/casos`, tres por página, con flechas, contador y puntos |
| Formulario "Solicitar Asesoría" | Captura de Nombre y Correo electrónico |
| Persistencia de la solicitud | `POST /api/nae/solicitudes` (HTTP 201) en `nae_solicitudes` |

### 4.2 Formulario — datos que registra

| Campo | Tipo | Requerido |
|---|---|---|
| Nombre | texto | Sí |
| Correo electrónico | email | Sí |

### 4.3 Estado actual
- El carrusel se alimenta de la tabla `nae_casos_exito`; si está vacía, el backend siembra tres
  casos de ejemplo ("Proyecto Destacado 1/2/3").
- El administrador puede crear, editar y eliminar los casos desde la pestaña "Casos de Éxito NAE"
  del panel del Hub, y los cambios se reflejan en la página pública.
- El backend evita duplicados: si ya existe un caso con el mismo título, descripción e imagen,
  responde HTTP 200 con `duplicate: true` y no inserta una fila nueva. El formulario del panel
  también bloquea el doble envío mientras guarda.
- Las solicitudes se persisten y pueden consultarse y eliminarse desde el panel; no hay envío de
  correos ni seguimiento de estado.

---

## 5. MÓDULO INCUVALAB (INCUBACIÓN DE PROYECTOS) — desarrollo propio

**Función:** Gestionar el seguimiento y evolución de los emprendimientos en incubación, mediante
usuarios, cursos formativos (MOOC), mentorías por fases y administración de contenidos.

### 5.1 Autenticación y roles

**Roles soportados (cadena almacenada en BD `usuario.rol`):**

| Rol | Acceso / funcionalidad | Registro público |
|---|---|---|
| `Administrador` | Panel de administración, gestión de contenidos y reportes | No |
| `Mentor` | Crear cursos, gestionar mentees y asignar tareas | No |
| `Emprendedor` | Recibir tareas y entregar avances | Sí |
| `Estudiante` | Rol registrable en el sistema | Sí |
| `Institución` | Rol registrable en el sistema | Sí |

**Nota:** en la versión actual no existe una interfaz de gestión de usuarios; los roles Mentor y
Administrador se asignan de forma manual en la base de datos.

**Autenticación:**
- Registro público limitado a los roles Emprendedor, Estudiante e Institución; el backend rechaza
  Administrador y Mentor (roles privilegiados) con HTTP 400.
- Contraseña con verificación de fortaleza (≥8 caracteres, mayúscula, minúscula, número, especial).
- Inicio de sesión con hash (bcrypt) y emisión de token JWT (payload: id, email, rol).
- Verificación de sesión (`/verify-auth`).
- Recuperación de contraseña en dos pasos (`verify-email` + `reset-password`); no se envía un
  correo real, la verificación es directa contra la base de datos.

### 5.2 Funcionalidades implementadas por área

La página pública `/servicios` funciona como menú de acceso a los programas de Incuvalab: seis
tarjetas enlazan a Mentoría (`/mentoring`), Learning/MOOC (`/servicios/moocs`), Inspiring
(`/servicios/inspiring`), Partners (`/servicios/partners`), Challenger (`/servicios/challengers`)
y Revenue (`/servicios/revenue`). La tarjeta Revenue abre una página que consume
`GET /api/empresas_servicios` y muestra los servicios ofrecidos (imagen, título, subtítulo,
descripción y listado de servicios) administrados desde el panel, con un botón "Contacta con
nosotros" que lleva al formulario `/crud-revenue`.

#### a) Sistema de cursos (MOOC / aprendizaje)
| Funcionalidad | Descripción |
|---|---|
| Catálogo de cursos | Cursos con categorías, materias, escuelas y filtros |
| Búsqueda de cursos | Por título, proveedor, tipo y materia |
| Detalle de curso | Pestañas de visión general, temario, instructores y recursos |
| Crear curso | Roles Mentor y Administrador (`authMentorOrAdmin`); se enlaza a `mentor_id` o `administrador_id` resuelto por `usuario_id` |
| Editar / eliminar curso | Roles Mentor y Administrador (`authMentorOrAdmin`) |
| Contenido de curso | Diapositivas con video, texto embebido, cuestionarios y recursos (tabla `mooc_course_slides`) |
| Inscripción a curso | `POST /api/moocs/courses/:id/enroll`; una inscripción por usuario y curso (`mooc_enrollments`) |
| Progreso persistente | Marcar lección completada (`mooc_slide_progress`); el progreso se recalcula y guarda en la inscripción |
| Finalización de curso | `POST /api/moocs/enrollments/:id/complete`; marca la inscripción como completada al 100 % |
| Certificados | Emisión automática al completar (`mooc_certificates`); página pública `/certificados/:codigo` y "Mis inscripciones" (`/mis-inscripciones`) |
| Cursos externos | Campo `course_url`: el curso se abre en el proveedor externo y también puede marcarse como completado y certificarse en Incuvalab |
| Cuestionarios | Calificación en el cliente; no se registran los resultados |

#### b) Mentoría y asignaciones (incubación)
| Funcionalidad | Descripción |
|---|---|
| Gestión de mentees | El mentor ve sus emprendedores a cargo |
| Asignación de tareas | Mentor crea tareas con título, descripción, enlaces y archivos |
| Fases de incubación | Preincubación, Incubación, Lanzamiento |
| Entrega de avances | El emprendedor sube su entrega (archivos validados con multer) |
| Reporte de mentees | El administrador consulta avance por fase |
| Selección de mentores | Botones "Me interesa / No me interesa" en Partners; se persisten en `mentoring` (usuario, mentor y fecha) y se consultan desde el panel |

#### c) Contenidos institucionales (CRUD administrable)
| Área | Funcionalidad |
|---|---|
| Mentores | Registro y gestión de mentores; se muestran públicamente en Partners |
| Eventos | Gestión de eventos (título, descripción, fecha, hora, lugar); los eventos futuros se publican en el calendario público |
| Challengers | Gestión de retos (título, imagen, fecha, horario, contacto, destacado) |
| Inspiring talks | Gestión de charlas inspiradoras (título, speaker, descripción, imagen, video, contacto) |
| Empresas/servicios | CRUD de los servicios ofrecidos; su contenido se publica en `/servicios/revenue` |
| Contacto | Recepción y administración de mensajes de contacto |
| Asistencias a eventos | Registro y cancelación de asistencia por usuarios autenticados; consulta administrativa |

**Nota:** las rutas de gestión de contenidos (mentores, eventos, challengers, inspiring,
empresas/servicios, contacto y revenue) no aplican middleware de autenticación en el backend; la
restricción de acceso se implementa en el frontend mediante `ProtectedRoute` y el panel de
administración. Las excepciones son: asistencias a eventos (registro/cancelación con JWT y consulta
administrativa con rol Administrador), cursos (`authMentorOrAdmin`) e inscripción, progreso y
certificados (JWT).

#### d) Formularios de captación
| Formulario | Datos que registra |
|---|---|
| Contacto | nombres, correo, teléfono con código de país, tipo de consulta (general, soporte, información de servicios, colaboraciones) y mensaje |
| Revenue (inversión) | nombre, nº de contacto con código de país, nombre del proyecto/institución y descripción del apoyo |
| Partners (proyectos estudiantiles) | nombre del estudiante, semestre (1–8), carrera, contacto con código de país, nombre del proyecto, descripción, tipo de proyecto (aula, titulación, personal) y requerimiento |

**Administración de los formularios:** Contacto dispone de `POST`, `GET` y `DELETE`; sus mensajes se
listan con búsqueda y se eliminan desde la pestaña "Gestión de Contactos". Revenue dispone de
`POST`, `GET` y `DELETE`; sus solicitudes se listan con búsqueda y se eliminan desde la pestaña
"Solicitudes Revenue". Partners dispone de `POST`, `GET` y `DELETE`; sus registros se listan y
eliminan desde la pestaña "Proyectos / Partners".

### 5.3 Panel de administración

El administrador accede a un panel con las siguientes secciones:

| Sección | Funcionalidad verificada |
|---|---|
| Gestión de Mentores | Alta, edición y eliminación de mentores (nombre, teléfono, área, disponibilidad, imagen) |
| Gestión de Learning (MOOCs) | Alta, edición y eliminación de cursos (título, proveedor, imágenes, tipo, categoría, descripción y `course_url` para cursos externos) |
| Gestión de Inspiring | Alta, edición y eliminación de charlas inspiradoras |
| Gestión de Revenue | Alta, edición y eliminación de la tabla `empresas_servicios` (imagen, título, subtítulo, descripción y lista de servicios); su contenido se publica en `/servicios/revenue` |
| Solicitudes Revenue | Listado con búsqueda y eliminación de los registros captados por el formulario de Revenue |
| Gestión de Eventos | Alta, edición y eliminación de eventos, con filtro por año y validación de fechas futuras al crear |
| Registros a Eventos | Consulta de asistencias con filtros por evento, rol y búsqueda por correo o nombre del participante |
| Gestión de Challenger | Alta, edición y eliminación de retos (incluye marca "destacado") |
| Gestión de Contactos | Listado con búsqueda y eliminación de los mensajes del formulario de contacto |
| Proyectos / Partners | Listado con búsqueda y eliminación de los proyectos captados por el formulario de Partners |
| Selecciones de Mentores | Consulta y eliminación de las selecciones "Me interesa / No me interesa" registradas en Partners |
| Reporte Mentee | Selección de un mentee y consulta de su avance por fase (Preincubación, Incubación, Lanzamiento), tareas entregadas, pendientes y archivos |

**Nota:** el panel incluye la pestaña "Gestión de Learning (MOOCs)" (`AdminLearning`), donde el
administrador puede crear, editar y eliminar cursos, incluida la URL de un curso externo. La
creación y edición están permitidas a los roles Mentor y Administrador en el backend
(`authMentorOrAdmin`).

### 5.4 Base de datos (tablas principales)

**Hub Empresarial:** `admin_usuario`, `nae_solicitudes`, `uma_solicitudes`, `nae_casos_exito`, `uma_casos_exito`.

**Incuvalab:** `usuario`, `administrador`, `mentor`, `mooc_catalog` (incluye `course_url` para
cursos externos), `mooc_subjects`, `mooc_course_subjects`, `mooc_schools`, `mooc_school_subjects`,
`mooc_course_slides`, `mooc_enrollments`, `mooc_slide_progress`, `mooc_certificates`, `mentoring`,
`assignamet`, `file`, `curso`, `eventos`, `evento_asistencia`, `challenger`, `inspiring`,
`empresas_servicios`, `contactos`, `partners`, `revenue`.

### 5.5 API — principales endpoints

**Hub Empresarial (puerto 8083):**

| Método | Ruta | Función |
|---|---|---|
| POST | `/api/hub/login` | Inicio de sesión del administrador (JWT) |
| GET | `/api/hub/verify-auth` | Verificación de sesión |
| POST | `/api/nae/solicitudes` | Registrar solicitud NAE (público) |
| GET / DELETE | `/api/nae/solicitudes` | Listar / eliminar solicitudes (JWT) |
| GET | `/api/nae/casos` | Listar casos de éxito (público) |
| POST / PUT / DELETE | `/api/nae/casos` y `/api/nae/casos/:id` | Gestionar casos de éxito (JWT) |
| POST | `/api/uma/solicitudes` | Registrar solicitud UMA (público) |
| GET / DELETE | `/api/uma/solicitudes` | Listar / eliminar solicitudes (JWT) |
| GET | `/api/uma/casos` | Listar casos de éxito UMA (público) |
| POST / PUT / DELETE | `/api/uma/casos` y `/api/uma/casos/:id` | Gestionar casos de éxito UMA (JWT) |
| GET | `/api/hub/mentores` | Proxy de solo lectura a Incuvalab (JWT) |
| GET | `/api/hub/proyectos-crowdfunding` | Proxy de solo lectura a Crowdfunding (JWT) |

**Incuvalab (puerto 8000):**

| Método | Ruta | Función |
|---|---|---|
| POST | `/api/login` | Inicio de sesión (JWT) |
| GET | `/api/verify-auth` | Verificación de sesión activa |
| POST | `/api/usuario` | Registro de usuario (roles no privilegiados) |
| POST | `/api/verify-email` / `/api/reset-password` | Recuperación de contraseña |
| GET | `/api/moocs/categories`, `/courses/:id`, `/subjects`, `/schools`, `/all-courses`, `/my-courses`, `/courses/:category` | Catálogo MOOC |
| POST | `/api/moocs/courses` | Crear curso (Mentor/Administrador) |
| PUT / DELETE | `/api/moocs/courses/:id` | Editar / eliminar curso (Mentor/Administrador) |
| POST | `/api/moocs/courses/:id/enroll` | Inscribir al usuario autenticado en un curso |
| GET | `/api/moocs/courses/:id/enrollment` | Inscripción, progreso y certificado del usuario en el curso |
| GET | `/api/moocs/my-enrollments` | Cursos en los que el usuario está inscrito |
| POST | `/api/moocs/enrollments/:id/slides/:slideId/complete` | Marcar una lección como completada |
| POST | `/api/moocs/enrollments/:id/complete` | Finalizar el curso (100 %) y emitir certificado |
| GET | `/api/moocs/my-certificates` | Certificados del usuario autenticado |
| GET | `/api/moocs/certificates/:codigo` | Verificación pública de un certificado |
| GET/POST/PUT/DELETE | `/api/mentees`, `/api/assignments`, `/api/mentee-assignments` | Mentoría y tareas |
| POST | `/api/assignments/:id/deliver` | Entregar tarea con archivos |
| GET/POST/PUT/DELETE | `/api/mentor` y `/api/mentor/:id` | CRUD de mentores |
| GET/POST/PUT/DELETE | `/api/inspiring` y `/api/inspiring/:id` | CRUD de charlas inspiradoras |
| GET/POST/PUT/DELETE | `/api/challenger` y `/api/challenger/:id` | CRUD de challengers |
| GET/POST/PUT/DELETE | `/api/empresas_servicios` y `/api/empresas_servicios/:id` | CRUD de servicios (se publican en `/servicios/revenue`) |
| GET/POST/PUT/DELETE | `/api/eventos` y `/api/eventos/:id` | CRUD de eventos |
| GET | `/api/eventos/asistencias` | Consulta de asistencias a eventos (solo Administrador) |
| GET | `/api/eventos/mis-asistencias` | Eventos a los que el usuario autenticado se registró (JWT) |
| POST / DELETE | `/api/eventos/:id/asistencia` | Registrar / cancelar asistencia a un evento futuro (JWT) |
| POST / GET / DELETE | `/api/contacto` y `/api/contacto/:id` | Formulario de contacto y su administración |
| POST / GET / DELETE | `/api/revenue` y `/api/revenue/:id` | Formulario de Revenue y su administración |
| POST / GET / DELETE | `/api/proyectos` y `/api/proyectos/:id` | Formulario de Partners, su listado y eliminación |
| POST / GET / DELETE | `/api/mentoring` y `/api/mentoring/:id` | Selección "Me interesa / No me interesa" de mentores (JWT) |

---

## 6. MÓDULO CROWDFUNDING — SOLO INTEGRACIÓN EXTERNA

**Nota de alcance:** Este módulo **no es desarrollo propio**. Se integra una plataforma externa de
crowdfunding previamente desarrollada.

- El Hub redirige al usuario (puerto 8082) para visualizar campañas activas y participar.
- El panel del Hub consume `GET /api/hub/proyectos-crowdfunding`, un proxy de solo lectura hacia
  `GET /api/proyectos/todos` del backend externo (puerto 4001 en el host), para mostrar el listado
  de proyectos y su estado de aprobación.
- El sistema no gestiona transacciones ni facturación (regla RN-06 del perfil).

---

## 7. RELACIÓN DE LOS MÓDULOS DESARROLLADOS CON LOS OBJETIVOS Y ALCANCE DEL PERFIL

| Objetivo / Alcance del perfil | Estado en el sistema |
|---|---|
| Módulo de registro y autenticación | Implementado en Incuvalab (JWT, bcrypt, roles, recuperación) |
| Hub empresarial central | Implementado (navegación, backend propio, base de datos y panel de administración) |
| Módulo UMA | Implementado (información institucional, carrusel de casos de éxito y solicitudes persistentes) |
| Módulo NAE | Implementado (carrusel administrable y solicitudes persistentes) |
| Módulo Incuvalab (incubación) | Implementado — seguimiento por fases, mentorías, cursos MOOC con inscripción, progreso persistente y certificados (incluidos cursos externos), contenidos institucionales, eventos con asistencia y formularios de captación con su administración |
| Módulo de integración de crowdfunding | Implementado — redirección y consulta de solo lectura (no desarrolla la plataforma) |
| Panel de administración del Hub | Implementado — solicitudes NAE/UMA, casos NAE/UMA y vistas de integración |
| Panel de administración de Incuvalab | Implementado — MOOCs, mentores, partners, selecciones de mentores, eventos, challengers, inspiring, servicios, contactos y revenue |

---

## 8. LIMITACIONES / PENDIENTES DETECTADAS EN LA VERSIÓN ACTUAL

1. **Incuvalab — cuestionarios:** la calificación de los cuestionarios se calcula en el cliente y
   no se registran los resultados.
2. **Incuvalab — autorización en backend:** las rutas de contenidos (mentores, eventos,
   challengers, inspiring, empresas/servicios, contacto y revenue) no tienen middleware de
   autenticación; solo las asistencias a eventos, los cursos (`authMentorOrAdmin`) y las rutas de
   inscripción/progreso/certificado (JWT) validan autenticación. La protección del panel es
   efectiva en el frontend (`ProtectedRoute`), no en toda la API.
3. **Incuvalab — certificación:** el certificado lo emite Incuvalab al marcar el curso como
   completado. En cursos externos la finalización es autodeclarada por el usuario (no se valida
   contra el proveedor externo).
4. **Seguridad:** ambos backends usan un secreto JWT de respaldo hardcodeado si falta
   `JWT_SECRET`; debe configurarse siempre por entorno. La recuperación de contraseña no envía
   correo real.
5. **Hub:** el panel está protegido en el frontend y sus endpoints validan JWT, pero no existe
   gestión de múltiples administradores ni roles; el administrador se siembra al iniciar.
6. **Crowdfunding:** al tratarse de integración externa, cualquier mejora funcional depende de la
   plataforma integrada, no de este proyecto.

---

## 9. RESUMEN EJECUTIVO

- **Desarrollo propio:** Hub Empresarial (navegación, backend Express/MySQL y panel de
  administración), Módulo UMA (informativo, carrusel administrable + solicitudes), Módulo NAE
  (carrusel administrable + solicitudes), Módulo Incuvalab (autenticación, roles, cursos MOOC con
  inscripción, progreso persistente y certificados —incluidos cursos externos—, mentoría por fases,
  gestión de contenidos, eventos con registro de asistencia, formularios de captación —contacto,
  revenue y partners con listado/eliminación— y panel de administración con MOOCs, partners y
  selecciones de mentores).
- **Integración externa:** Crowdfunding (el Hub redirige a la plataforma externa y muestra sus
  proyectos en modo lectura; no gestiona transacciones).
- **Tecnología:** React, Node.js/Express, MySQL, Docker; seguridad con JWT y hash de contraseñas.
