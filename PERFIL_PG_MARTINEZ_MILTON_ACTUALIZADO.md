# PERFIL DE PROYECTO DE GRADO — VERSIÓN ACTUALIZADA AL SOFTWARE TERMINADO

**Proyecto:** Hub Empresarial — Universidad Privada del Valle (Univalle)
**Autor:** Milton Martínez
**Documento base:** `PERFIL_PG_MARTINEZ_MILTON.md` (versión prototipo)
**Criterio de esta versión:** el software implementado es la fuente de verdad. Este documento reemplaza la descripción del prototipo y actualiza los objetivos específicos, los módulos y el alcance para que coincidan con el sistema terminado.

---

ÍNDICE DE CONTENIDO

1. Introducción
2. Planteamiento del problema
   2.1. Diagrama de Ishikawa
   2.2. Formulación del problema
3. Justificación
   3.1. Justificación técnica
   3.2. Justificación económica
   3.3. Justificación social
4. Objetivos
   4.1. Objetivo general
   4.2. Objetivos específicos
5. Alcance
   5.1. Módulo de registro y autenticación
   5.2. Módulo Hub Empresarial (principal)
   5.3. Módulos UMA y NAE
   5.4. Módulo Incuvalab
   5.5. Módulo de integración de Crowdfunding
6. Límites
7. Marco teórico
   7.1. Marco conceptual
   7.2. Marco técnico
   7.3. Marco metodológico
   7.4. Pruebas en el desarrollo de software
8. Metodología de desarrollo de la propuesta
   8.1. Métodos y herramientas de desarrollo
   8.2. Fases del desarrollo
   8.3. Roles en Scrum
   8.4. Relación con los objetivos específicos
9. Marco metodológico de la investigación
   9.1. Enfoque de investigación
   9.2. Tipo de investigación
   9.3. Método de investigación
   9.4. Técnicas de recolección de datos
   9.5. Población y muestra
   9.6. Herramientas de información
   9.7. Fuentes de información
10. Anexo: matriz de actualización respecto al prototipo

---

# 1. INTRODUCCIÓN

El emprendimiento innovador se ha consolidado como un motor clave para el desarrollo social y económico, especialmente en el ámbito universitario, donde los estudiantes transforman ideas en proyectos con potencial de impacto. Sin embargo, enfrentan limitaciones en acceso a financiamiento, visibilidad y mentoría especializada, lo que restringe su crecimiento y dificulta la consolidación de un ecosistema emprendedor sólido.

En la Universidad Privada del Valle (Univalle), particularmente en la Facultad de Ciencias Empresariales, existen programas de apoyo como NAE, UMA e Incuvalab, además de iniciativas de asesoría académica y tecnológica. No obstante, estos esfuerzos se encuentran dispersos, lo que dificulta la articulación entre estudiantes, mentores, inversionistas y unidades académicas. Esta falta de integración provoca que muchos proyectos con alto potencial no logren trascender más allá de su etapa inicial, limitando su impacto en la comunidad universitaria y en el entorno empresarial.

Ante esta situación, surge la necesidad de una solución tecnológica integral que centralice y potencie los recursos disponibles. La propuesta consiste en el diseño e implementación de una plataforma digital tipo Hub empresarial que articule los programas institucionales existentes: UMA (Unidad de Desarrollos Tecnológicos), NAE (Núcleo de Asesoramiento Empresarial) e Incuvalab (incubación de emprendimientos), e integre el acceso a una plataforma externa de financiamiento colectivo (crowdfunding). Este Hub busca convertirse en un espacio dinámico donde converjan los distintos actores del ecosistema emprendedor universitario, promoviendo la colaboración, la innovación y el acceso equitativo a oportunidades de crecimiento.

El objetivo principal del proyecto es facilitar la visibilidad, el seguimiento y el crecimiento de los proyectos innovadores, optimizando procesos de gestión, fortaleciendo la cultura emprendedora y promoviendo la interacción entre estudiantes, mentores e inversionistas. De esta manera, el proyecto no solo contribuye al desarrollo tecnológico institucional, sino que también busca generar un impacto positivo en la formación de estudiantes emprendedores y en la consolidación de un entorno académico orientado a la innovación y sostenibilidad.

En cuanto a antecedentes, en Bolivia se han desarrollado algunas plataformas digitalizadas de emprendimiento, pero la mayoría funcionan de manera aislada o con un único hub centralizado, lo que limita la cobertura y la integración de servicios. Estos esfuerzos muestran que existe un interés creciente en digitalizar procesos de incubación y apoyo a emprendedores, pero aún no se ha consolidado una herramienta integral que articule mentoría, financiamiento colectivo y gestión de proyectos en un solo espacio. En este sentido, la propuesta de Univalle busca llenar ese vacío, ofreciendo una solución más completa y adaptada a las necesidades de la comunidad universitaria.

A diferencia de la versión de perfil elaborada durante la etapa de prototipo, el sistema ya se encuentra implementado y desplegado mediante contenedores Docker. El software terminado está compuesto por el Hub Empresarial (frontend y backend propios), los módulos UMA y NAE integrados en el Hub, el módulo Incuvalab (aplicación independiente con autenticación, cursos MOOC, mentoría por fases, eventos, contenidos institucionales y panel administrativo) y la integración con la plataforma externa de Crowdfunding. Por tanto, este documento actualiza los objetivos y los módulos para reflejar las funcionalidades realmente construidas.

# 2. PLANTEAMIENTO DEL PROBLEMA

Los estudiantes dentro de la Facultad de Ciencias Empresariales de la Universidad Univalle desarrollan proyectos con ideas innovadoras como parte de su formación académica y actualmente no existe una plataforma digital institucional que permita visibilizar sus proyectos, postular a los programas de asesoría e incubación, dar seguimiento a la mentoría con mentores calificados y acceder a fuentes de financiamiento.

La transformación digital se debe a la necesidad de crecer con las tecnologías digitales, lo que se traduce en la necesidad de adaptar las tecnologías y los modelos comerciales para atender eficazmente al consumidor digital.

Por otro lado, se puede observar un factor relevante como la falta de herramientas digitales integradas, que logren la promoción efectiva de los proyectos y el acceso a financiamiento inicial. Sin una plataforma que concentre funcionalidades clave como visibilidad pública, captación de solicitudes, espacios de mentoría y la integración con plataformas de crowdfunding, muchos proyectos pierden oportunidades para su crecimiento. Asimismo, los estudiantes enfrentan dificultades para acceder a información actualizada y confiable sobre recursos de apoyo, generando una desconexión entre la demanda de financiamiento y la oferta de proyectos o asesoría.

Esta situación no solo afecta el desarrollo de los proyectos estudiantiles, sino también la proyección institucional de Univalle como promotora de emprendimientos innovadores.

La falta de una plataforma digital integrada reduce la motivación de los estudiantes y limita su preparación práctica para el mercado laboral, además de restringir la capacidad de la universidad para posicionarse como referente en innovación y emprendimiento.

Las principales causas que contribuyen a la problemática del apoyo integral y de la limitada visibilidad a los proyectos de emprendedores innovadores en la Facultad de Ciencias Empresariales de la Universidad Univalle se pueden observar en el Diagrama de Ishikawa (Figura 2.1).

## 2.1. DIAGRAMA DE ISHIKAWA

En este proyecto se empleará el Diagrama de Ishikawa como herramienta metodológica para identificar y organizar las causas de la problemática central.

Figura 2.1 — Diagrama de Ishikawa con el fin de identificar y organizar las causas de la problemática central.

Fuente: Elaboración propia, 2026.

## 2.2. FORMULACIÓN DEL PROBLEMA

¿De qué manera la ausencia de una plataforma digital integral limita la visibilidad, el acceso a financiamiento y la mentoría de los proyectos innovadores de los estudiantes de la Facultad de Ciencias Empresariales de la Universidad Privada del Valle?

# 3. JUSTIFICACIÓN

## 3.1. JUSTIFICACIÓN TÉCNICA

El desarrollo de la plataforma digital se basó en tecnologías de software libre y frameworks modernos, lo que permitió flexibilidad, escalabilidad y reducción de costos en licencias. Se implementó una arquitectura modular que facilita futuras mejoras sin comprometer la estabilidad del sistema.

La solución terminada emplea React 19 con Vite en el frontend (TypeScript en el Hub y JavaScript/JSX en Incuvalab), Node.js con Express 5 en los backends, MySQL 8 como base de datos relacional y Docker con Docker Compose para la contenerización de siete servicios. La seguridad se apoya en JWT, hash de contraseñas con bcrypt, consultas parametrizadas y variables de entorno. Aunque se emplean tecnologías abiertas, el código fuente no es público, con el fin de garantizar seguridad, privacidad y exclusividad en la gestión de datos de los proyectos. La plataforma es accesible desde múltiples dispositivos y sistemas operativos, asegurando compatibilidad y una mejor experiencia de usuario.

## 3.2. JUSTIFICACIÓN ECONÓMICA

La sostenibilidad del sistema se plantea mediante un modelo de acceso gratuito orientado a estudiantes y emprendedores de la Facultad de Ciencias Empresariales, priorizando el impacto académico y el fortalecimiento del ecosistema emprendedor universitario.

El sistema no gestiona directamente transacciones económicas ni facturación, ya que el componente de financiamiento colectivo se integra mediante una plataforma externa previamente desarrollada. Sin embargo, se contempla que la plataforma pueda evolucionar a futuro hacia la incorporación de servicios adicionales o funcionalidades avanzadas que aporten valor institucional.

La inversión inicial estuvo enfocada en infraestructura tecnológica, desarrollo y diseño e implementación del sistema, permitiendo mejorar la organización, visibilidad y seguimiento de proyectos. Esto contribuye indirectamente a la generación de valor económico al fortalecer emprendimientos con potencial de crecimiento dentro de la universidad.

## 3.3. JUSTIFICACIÓN SOCIAL

El desarrollo de esta plataforma resulta conveniente en el contexto actual porque la Facultad de Ciencias Empresariales de Univalle ya cuenta con programas de apoyo al emprendimiento (UMA, NAE e Incuvalab), pero carece de un canal digital que los articule y los haga accesibles al conjunto de la comunidad universitaria. La plataforma no crea estructuras desde cero, sino que potencia recursos institucionales existentes, lo que reduce barreras de adopción y maximiza el impacto con una inversión focalizada.

En cuanto a su relevancia social, el emprendimiento universitario representa una de las vías más efectivas para la generación de empleo, la reducción de la pobreza y el desarrollo económico local en contextos como el boliviano, donde el acceso a capital semilla y redes de mentoría es limitado para jóvenes sin trayectoria empresarial previa. Una plataforma que democratice el acceso a estos recursos dentro de la universidad contribuye directamente a reducir la brecha entre el potencial creativo de los estudiantes y las oportunidades reales de desarrollarlo.

Las implicaciones prácticas del proyecto son concretas y medibles: los estudiantes pueden visibilizar sus proyectos, solicitar asesoría y desarrollo tecnológico, acceder a mentores calificados, inscribirse a eventos, formarse mediante cursos MOOC y postularse a financiamiento colectivo desde un único entorno digital; los docentes y mentores disponen de herramientas para dar seguimiento estructurado a los emprendimientos que acompañan; los administradores institucionales cuentan con paneles administrativos con listados y reportes de avance que les permiten tomar decisiones sobre qué iniciativas apoyar y cómo asignar recursos. Esta cadena de valor digital reemplaza procesos dispersos en documentos físicos y correos electrónicos, reduciendo tiempos, pérdidas de información y desmotivación estudiantil.

El aporte concreto del proyecto a la sociedad es doble. A nivel individual, fortalece las competencias prácticas de los estudiantes al exponerlos a herramientas de gestión, visibilidad y financiamiento que reproducen las dinámicas del ecosistema emprendedor real. A nivel institucional, posiciona a Univalle como una universidad activamente comprometida con la innovación y el desarrollo productivo del país, lo que puede traducirse en alianzas con organismos públicos, fondos de inversión e instituciones de cooperación interesados en apoyar emprendimientos con base universitaria.

# 4. OBJETIVOS

## 4.1. OBJETIVO GENERAL

Diseñar y desarrollar una plataforma digital integral para la gestión, promoción y apoyo de emprendimientos innovadores en la Facultad de Ciencias Empresariales de la Universidad Privada del Valle.

## 4.2. OBJETIVOS ESPECÍFICOS

Los objetivos específicos se actualizan para cubrir los módulos realmente implementados en el software terminado. Cada objetivo se corresponde con uno o más módulos del alcance (sección 5) y con un conjunto verificable de funcionalidades.

**OE1. Implementar el módulo de registro y autenticación de usuarios en Incuvalab**, con validación de datos, hash de contraseñas mediante bcrypt, emisión de tokens JWT, control de acceso por roles (Administrador, Mentor, Emprendedor, Estudiante e Institución), verificación de sesión y recuperación de contraseña, garantizando usabilidad y escalabilidad para múltiples usuarios.

**OE2. Desarrollar el Hub Empresarial central** como punto de navegación e integración de los módulos UMA, NAE, Incuvalab y la plataforma externa de Crowdfunding, con backend propio, base de datos MySQL y panel administrativo para la gestión de solicitudes UMA/NAE, la administración de los carruseles de casos de éxito y la consulta de solo lectura de mentores y proyectos externos.

**OE3. Desarrollar el módulo UMA (Unidad de Desarrollos Tecnológicos)** con página informativa, carrusel público de casos de éxito administrable desde el panel del Hub y formulario de solicitud de desarrollo tecnológico con persistencia en base de datos, listado y eliminación de solicitudes por parte del administrador.

**OE4. Desarrollar el módulo NAE (Núcleo de Asesoramiento Empresarial)** con carrusel público de casos de éxito administrable desde el panel del Hub y formulario de solicitud de asesoría con persistencia en base de datos, listado y eliminación de solicitudes por parte del administrador.

**OE5. Desarrollar en Incuvalab el módulo de mentoría e incubación de emprendimientos**, mediante la gestión de mentees, la asignación de tareas por fases (Preincubación, Incubación y Lanzamiento) con enlaces y archivos adjuntos, la entrega de avances por parte del emprendedor y el reporte administrativo de avance por fase y estado de entregas.

**OE6. Desarrollar en Incuvalab el módulo de formación MOOC**, con catálogo público organizado por categorías, materias y escuelas, búsqueda y filtros, detalle del curso, contenido por diapositivas con video, texto, cuestionarios y recursos, constructor de cursos para el rol Mentor y sección "Mis cursos" con estados de publicación.

**OE7. Desarrollar en Incuvalab la gestión de contenidos institucionales, eventos y formularios de captación**, incluyendo mentores, inspiring talks, challengers (retos), empresas/servicios, eventos con inscripción y cancelación de asistencia por parte de usuarios autenticados, y formularios públicos de contacto, revenue y partners con persistencia en base de datos, junto con su administración desde el panel.

**OE8. Integrar la plataforma externa de Crowdfunding dentro del Hub Empresarial**, para facilitar el acceso a financiamiento colectivo de los proyectos innovadores, permitiendo a los usuarios visualizar campañas y redirigirse al sistema externo de inversión, sin que el Hub gestione transacciones económicas.

# 5. ALCANCE

El sistema se estructura en módulos que agrupan las funcionalidades implementadas. Cada módulo responde a necesidades específicas de los usuarios y garantiza una implementación organizada, escalable y mantenible.

## 5.1. MÓDULO DE REGISTRO Y AUTENTICACIÓN

Implementado principalmente en Incuvalab y complementado con la autenticación del administrador del Hub.

- Registro e inicio de sesión con autenticación segura.
- Contraseñas almacenadas con hash (bcrypt) y sesiones gestionadas mediante tokens JWT.
- Gestión de roles: Administrador, Mentor, Emprendedor, Estudiante e Institución. El registro público permite únicamente los roles Emprendedor, Estudiante e Institución; los roles Mentor y Administrador se asignan de forma manual en la base de datos, ya que no existe una interfaz de gestión de usuarios.,
- Validación de la fortaleza de contraseña en el registro (mínimo 8 caracteres, mayúscula, minúscula, número y carácter especial) y validación del formato de correo.
- Verificación de sesión activa y recuperación de contraseña mediante la validación del correo registrado y el establecimiento de una nueva contraseña.
- Protección de rutas en el frontend mediante componentes de ruta protegida; el panel administrativo de Incuvalab restringe el acceso al rol Administrador y el panel del Hub exige token JWT de administrador.

## 5.2. MÓDULO HUB EMPRESARIAL (PRINCIPAL)

Página central del sistema que actúa como integrador y navegador de los módulos.

- Página central con acceso a los módulos UMA, NAE, Incuvalab y a la plataforma externa de Crowdfunding.
- Tarjetas de acceso a los cuatro módulos y menú superior de navegación.
- Páginas informativas de los módulos y enlaces de navegación a las aplicaciones Incuvalab (puerto 8081) y Crowdfunding (puerto 8082).
- Backend propio en Node.js/Express 5 (puerto 8083) con base de datos MySQL independiente.
- Autenticación del administrador del Hub mediante bcrypt y JWT, con token de sesión.
- Panel de administración protegido por autenticación, con las siguientes pestañas: Solicitudes NAE, Solicitudes UMA, Casos de Éxito NAE, Casos de Éxito UMA, Mentores (consulta de solo lectura desde Incuvalab) y Proyectos (consulta de solo lectura desde Crowdfunding).
- Gestión de solicitudes UMA y NAE (listado y eliminación) y mantenimiento (alta, edición y eliminación) de los casos de éxito de ambos carruseles.
- El Hub no registra proyectos propios: la captación de solicitudes se realiza mediante los formularios de UMA y NAE, mientras que la gestión de emprendimientos y mentorías corresponde a Incuvalab.

## 5.3. MÓDULOS UMA Y NAE

Ambos módulos se presentan dentro de la misma aplicación del Hub, comparten su identidad visual y cuentan con un carrusel público de casos de éxito administrable.

**UMA (Unidad de Desarrollos Tecnológicos):**
- Página informativa con título, subtítulo y descripción de la unidad.
- Carrusel público de casos de éxito con navegación, contador y puntos indicadores.
- Formulario "Solicitar desarrollo" con nombre, correo electrónico y mensaje.
- Persistencia de la solicitud en la tabla `uma_solicitudes` y mensaje de confirmación.
- Listado y eliminación de solicitudes desde el panel del Hub.
- Administración de los casos de éxito del carrusel desde el panel (alta, edición y eliminación), con protección mediante JWT.

**NAE (Núcleo de Asesoramiento Empresarial):**
- Página informativa con título, subtítulo y descripción del núcleo.
- Carrusel público de casos de éxito administrable.
- Formulario "Solicitar Asesoría" con nombre y correo electrónico.
- Persistencia de la solicitud en la tabla `nae_solicitudes` y mensaje de confirmación.
- Listado y eliminación de solicitudes desde el panel del Hub.
- Administración de los casos de éxito del carrusel desde el panel, con protección mediante JWT.

Ambos módulos evitan duplicados de casos de éxito y permiten que los cambios realizados en el panel se reflejen en las páginas públicas.

## 5.4. MÓDULO INCUVALAB (INCUBACIÓN DE PROYECTOS)

Aplicación independiente (frontend en el puerto 8081 y backend en el 8000) integrada al Hub mediante enlaces de navegación y una API de solo lectura para la consulta de mentores.

### 5.4.1. Autenticación y usuarios

- Registro público con verificación de fortaleza de contraseña para los roles Emprendedor, Estudiante e Institución.
- Inicio de sesión con bcrypt y JWT, verificación de sesión y recuperación de contraseña en dos pasos.
- Roles diferenciados: Administrador (panel y gestión), Mentor (cursos, mentees y asignaciones), Emprendedor (tareas y entregas), Estudiante e Institución (registro y participación).
- Perfil de usuario y consulta de cursos y tareas según el rol.

### 5.4.2. Cursos MOOC (aprendizaje)

- Catálogo público de cursos organizado por categorías, materias y escuelas, con búsqueda por texto y filtros.
- Detalle del curso con información general, temario, instructores y recursos.
- Contenido por diapositivas que puede incluir video, texto, cuestionarios y recursos.
- Constructor de cursos con creación restringida al rol Mentor, edición y eliminación para usuarios autenticados.
- Sección "Mis cursos" con el estado del curso (borrador, activo, inactivo) y acceso al constructor.
- Reproducción del contenido desde el aula virtual, con el avance calculado según la diapositiva actual.

### 5.4.3. Mentoría y asignaciones

- El Mentor consulta sus mentees y crea asignaciones con título, descripción, enlaces y archivos adjuntos, clasificadas por fase del proceso: Preincubación, Incubación y Lanzamiento.
- El Emprendedor consulta sus tareas, descarga los recursos y entrega sus avances adjuntando archivos o enlaces; la entrega cambia el estado de la asignación a "entregada".
- Carga de archivos validada por tipo y tamaño mediante multer (documentos, imágenes, presentaciones y video).
- El Administrador consulta el reporte de mentees con el avance por fase y el estado de las entregas.

### 5.4.4. Contenidos institucionales, eventos y formularios de captación

- Gestión administrativa de mentores, eventos, challengers (retos), inspiring talks, empresas/servicios y mensajes de contacto, con vistas públicas para mentores, eventos, challengers e inspiring talks.
- Página pública de eventos con organización por mes, y registro o cancelación de asistencia por parte de usuarios autenticados; solo se permite el registro a eventos futuros.
- Panel administrativo de registros a eventos con filtros por evento, rol y búsqueda, accesible solo al rol Administrador.
- Formularios públicos de captación:
  - Contacto: nombres, correo, teléfono, tipo de consulta y mensaje; se lista y elimina desde el panel.
  - Revenue (solicitudes de inversión): nombre, número de contacto, nombre del proyecto/institución y descripción del apoyo; se lista y elimina desde el panel mediante la sección "Solicitudes Revenue".
  - Partners (proyectos estudiantiles): nombre del estudiante, semestre, carrera, contacto, nombre del proyecto, descripción, tipo de proyecto y requerimiento; en la versión actual solo dispone de alta.

### 5.4.5. Panel de administración

Secciones implementadas para la gestión de:

- Mentores.
- Charlas inspiradoras (Inspiring).
- Empresas/servicios (rotulada como "Gestión de Revenue", administra la tabla `empresas_servicios`).
- Solicitudes Revenue (registros captados por el formulario de revenue).
- Eventos.
- Registros a eventos (asistencias).
- Challengers.
- Mensajes de contacto.
- Reporte de mentees.

El acceso está restringido al rol Administrador mediante rutas protegidas en el frontend.

### 5.4.6. Limitaciones de la versión actual

- La inscripción a cursos no está implementada en el backend: el botón de inscripción no registra la matrícula y no existen endpoints de inscripción ni de progreso; el avance se calcula solo durante la sesión de visualización.
- Los cuestionarios de las diapositivas se resuelven en el cliente y no registran calificación en la base de datos.
- La recuperación de contraseña valida el correo registrado, pero no envía un correo electrónico real, ya que no se integra un servicio de mensajería.
- La protección del panel de administración se aplica en el frontend mediante rutas protegidas; varias rutas de gestión de contenidos no verifican el rol del usuario en el backend, por lo que se recomienda reforzar la autorización en la API antes de un despliegue en producción.
- El formulario de Partners solo dispone de alta; no existen endpoints de consulta ni de eliminación para esos registros en la versión actual.
- No existe una interfaz de gestión de usuarios; los roles Mentor y Administrador se asignan manualmente en la base de datos.

## 5.5. MÓDULO DE INTEGRACIÓN DE CROWDFUNDING

- Acceso desde el Hub a la plataforma externa de financiamiento colectivo mediante redirección a las campañas.
- Consulta de solo lectura de los proyectos y su estado en el panel administrativo del Hub, a través de un proxy hacia la API externa.
- El desarrollo, la gestión de campañas y las transacciones corresponden a la plataforma externa; el Hub no gestiona transacciones económicas.

# 6. LÍMITES

- El alcance se limita a proyectos de la Facultad de Ciencias Empresariales de Univalle.
- No se contempla integración con redes sociales externas en la versión actual.
- La aplicación usa software libre como base tecnológica, pero no es de código abierto.
- La plataforma no asume responsabilidades legales sobre la veracidad de la información proporcionada por los negocios o usuarios registrados.
- El sistema no realiza facturación ni gestión directa de transacciones económicas dentro del Hub Empresarial.
- La plataforma de Crowdfunding se integra como sistema externo; su desarrollo, administración y operación no forman parte del alcance de este proyecto.
- La versión actual no incluye envío real de correos electrónicos ni integración con pasarelas de pago.
- La gestión de usuarios y la asignación de roles privilegiados se realizan de forma manual en la base de datos.

# 7. MARCO TEÓRICO

## 7.1. MARCO CONCEPTUAL

### 7.1.1. EMPRENDIMIENTO UNIVERSITARIO

"Actualmente el emprendimiento es el mejor mecanismo para generar riqueza en un país ya que dinamiza la rueda de la economía, creando empleos y oportunidades que crean ingresos, aumentan el consumo y mejoran la calidad de vida de todas las personas."

Los emprendimientos de base universitaria presentan mayores tasas de innovación y sostenibilidad que los surgidos fuera del ámbito académico, debido al acceso a conocimiento especializado, redes institucionales y cultura de investigación.

### 7.1.2. PLATAFORMA DIGITAL

Las plataformas digitales o plataformas virtuales son espacios en Internet que permiten la ejecución de diversas aplicaciones o programas en un mismo lugar para satisfacer distintas necesidades.

Las plataformas no son simplemente sitios web o aplicaciones, sino infraestructuras que facilitan interacciones de valor entre dos o más grupos de usuarios, generando efectos de red: cuantos más participantes se incorporan, mayor es el valor que la plataforma ofrece a todos.

### 7.1.3. CROWDFUNDING (FINANCIAMIENTO COLECTIVO)

El crowdfunding, también conocido como micromecenazgo, puede traducirse literalmente como la financiación de una multitud. Se trata de un modelo de financiación colectiva en el que un grupo de personas apoya con su dinero una iniciativa y lo hace a través de pequeñas cantidades.

Se estudia cómo la integración de un módulo de crowdfunding dentro del Hub Empresarial puede ampliar las oportunidades de financiamiento inicial para los proyectos innovadores, conectando estudiantes con potenciales inversionistas.

### 7.1.4. MENTORÍA VIRTUAL

La mentoría virtual permite que un mentor guíe y apoye a los estudiantes en línea. Se analiza la importancia de espacios digitales de acompañamiento, donde mentores especializados guíen a los emprendedores en el desarrollo de sus proyectos, fortaleciendo la calidad del apoyo académico y práctico.

### 7.1.5. ECOSISTEMA EMPRENDEDOR

En la última década, la definición "ecosistemas de emprendimiento" ha cobrado gran relevancia dentro de los procesos de investigación relacionados con el campo de la gestión y los negocios.

Se evalúa cómo la plataforma contribuye a consolidar un ecosistema digital de emprendimiento dentro de Univalle, integrando actores clave como estudiantes, mentores, inversionistas y programas institucionales.

### 7.1.6. TRANSFORMACIÓN DIGITAL EN EDUCACIÓN

La transformación digital es el proceso de integrar las tecnologías digitales en todas las partes de una organización, como productos, servicios u operaciones, para ofrecer valor a los clientes.

En el presente proyecto, la transformación digital se materializa en la plataforma Hub Empresarial, que centraliza la gestión de emprendimientos innovadores en Univalle.

### 7.1.7. ANÁLISIS DE DATOS Y TOMA DE DECISIONES

El análisis de datos es la tarea que consiste en examinar un conjunto de información con el propósito de sacar conclusiones útiles para poder tomar decisiones, así como ampliar conocimientos de diversos temas.

El sistema incorpora paneles administrativos con listados y reportes de avance (solicitudes UMA y NAE, casos de éxito, mentores, avance de mentees por fase, registros a eventos, solicitudes de revenue y proyectos de la plataforma externa), que apoyan la toma de decisiones institucionales.

## 7.2. MARCO TÉCNICO

### 7.2.1. ARQUITECTURA MODULAR DE SOFTWARE

Es una metodología clave en el desarrollo de software, que consiste en dividir un sistema en partes más pequeñas y manejables llamadas módulos.

El sistema implementado adopta esta arquitectura organizando sus funcionalidades en módulos claramente delimitados: registro y autenticación, Hub de navegación e integración, UMA, NAE, Incuvalab (cursos MOOC, mentoría por fases, eventos, contenidos institucionales y formularios de captación) e integración con la plataforma externa de Crowdfunding, lo que facilita el desarrollo incremental y futuras ampliaciones dentro del Hub Empresarial.

### 7.2.2. JAVASCRIPT Y TYPESCRIPT

JavaScript es un lenguaje de programación creado en 1995 dentro del proyecto para el navegador Netscape Navigator con el objetivo de hacer la navegación web más dinámica e interactiva. TypeScript es un superconjunto de JavaScript que añade tipado estático y mejora la mantenibilidad del código.

En el presente proyecto, JavaScript es fundamental para la construcción de la interfaz y la lógica del sistema. El Hub Empresarial se implementa con React y TypeScript, mientras que Incuvalab utiliza React con JavaScript (JSX); entre ambos cubren la navegación, el catálogo de cursos, la mentoría, los contenidos institucionales y los formularios de captación.

### 7.2.3. REACT JS

React JS es una librería JavaScript desarrollada con el objetivo de facilitar la creación de interfaces de usuario de una manera ágil y versátil. Se suele pensar que se trata de un framework, como en el caso de sus rivales (AngularJS), pero no es así; se trata de una librería, lo cual la hace mucho más liviana.

La versión web del sistema está desarrollada con React 19 y Vite, permitiendo construir una interfaz rápida, modular y escalable. Se complementa con Tailwind CSS para el diseño y con React Router para la navegación.

### 7.2.4. NODE.JS Y EXPRESS

Node.js es un entorno de ejecución de JavaScript del lado del servidor. Fue diseñado para construir aplicaciones escalables y eficientes, especialmente aquellas que manejan muchas operaciones de entrada/salida (I/O) como servidores web, APIs y sistemas en tiempo real.

Express es el framework web más popular de Node y es la librería subyacente para un gran número de otros frameworks web de Node populares.

En el sistema implementado, los backends están construidos con Node.js y Express 5: el de Incuvalab se ejecuta en el puerto 8000 y el del Hub en el 8083, mientras que la plataforma externa de Crowdfunding escucha en el puerto 4000 dentro de su contenedor y se publica en el 4001 de la máquina anfitriona. Cada backend expone una API REST para su frontend, y el Hub actúa como integrador mediante servicios de solo lectura hacia Incuvalab y Crowdfunding.

### 7.2.5. MYSQL Y BASES DE DATOS RELACIONALES

MySQL es el sistema de gestión de bases de datos de código abierto más popular del mundo. Las bases de datos son los repositorios de información esencial para todas las aplicaciones de software.

El sistema utiliza MySQL 8 en contenedores Docker, con bases de datos independientes: una para el Hub (administradores, solicitudes UMA y NAE, casos de éxito) y otra para Incuvalab (usuarios y roles, cursos MOOC y su contenido, asignaciones y archivos de entrega, mentores, eventos y asistencias, challengers, inspiring talks, contactos, revenue y partners). La plataforma externa de Crowdfunding mantiene su propia base de datos.

### 7.2.6. API REST

Una API REST (Representational State Transfer) es un tipo de arquitectura de diseño de software que se utiliza para crear servicios web que permiten la comunicación y transferencia de datos entre diferentes sistemas.

En el sistema implementado, la comunicación entre el frontend y el backend se realiza mediante una API REST, garantizando una arquitectura desacoplada, escalable y flexible.

### 7.2.7. NPM (NODE PACKAGE MANAGER)

NPM (Node Package Manager) es el gestor de paquetes predeterminado para el entorno de ejecución de JavaScript Node.js.

Se utiliza npm para administrar librerías tanto en frontend como en backend, facilitando el desarrollo del sistema y asegurando consistencia en el entorno de trabajo.

### 7.2.8. GIT Y GITHUB

Git y GitHub son un conjunto de herramientas diseñadas para facilitar la colaboración en el desarrollo de código. Permiten que varias personas trabajen en el código simultáneamente sin interferir entre sí.

El desarrollo del sistema se gestiona en un repositorio Git con ramas de trabajo (por ejemplo, `main` y `Dev`), lo que permite el control de cambios y la integración ordenada de los avances de frontend y backend.

### 7.2.9. FIGMA

Figma es una herramienta de diseño gráfico y de interfaces basada en la nube.

Se utilizó para definir la estructura visual del sistema, incluyendo el diseño del Hub Empresarial y sus módulos, permitiendo una mejor planificación de la experiencia de usuario.

### 7.2.10. TRELLO

Trello es una herramienta basada en la metodología Kanban, que permite organizar tareas en tableros visuales.

Se utilizó para organizar tareas, asignar responsabilidades y dar seguimiento al desarrollo del sistema.

### 7.2.11. VISUAL STUDIO CODE

Visual Studio Code es un editor de código fuente desarrollado por Microsoft que cuenta con IntelliSense, permitiendo ir más allá del resaltado de sintaxis y autocompletado.

Fue utilizado como entorno principal de desarrollo para frontend y backend, facilitando la programación, depuración y control de versiones.

### 7.2.12. SEGURIDAD EN APLICACIONES WEB

La seguridad de las aplicaciones se refiere al proceso de proteger las aplicaciones de las amenazas.

En el sistema se implementaron mecanismos como:

- Autenticación segura mediante JWT y hash de contraseñas con bcrypt.
- Validación de datos en los formularios y en los endpoints.
- Consultas parametrizadas a la base de datos para prevenir la inyección SQL.
- Control de acceso por rol en las rutas del frontend y en los endpoints que lo aplican (por ejemplo, creación de cursos exclusiva del rol Mentor y consulta de asistencias exclusiva del rol Administrador).
- Uso de variables de entorno (.env) para credenciales y secretos.
- Protección de credenciales y exclusión de los archivos .env del control de versiones.
- Carga de archivos validada por tipo y tamaño mediante multer.

Esto garantiza la seguridad de la información dentro del Hub Empresarial.

### 7.2.13. DOCKER

Docker es la tecnología que permite desarrollar, desplegar y ejecutar aplicaciones en entornos aislados denominados contenedores.

Se utiliza para la contenerización de los servicios que integran la solución tecnológica, incluyendo los módulos Hub Empresarial, Incuvalab y Crowdfunding. Mediante contenedores independientes para los componentes frontend y backend, se facilita la administración de dependencias, la integración entre servicios y el despliegue uniforme de la plataforma, optimizando su portabilidad, mantenibilidad y escalabilidad.

La solución se orquesta con Docker Compose y siete servicios: `hub-frontend`, `hub-backend`, `hub-db`, `incuvalab-frontend`, `incuvalab-backend`, `crowdfunding-frontend` y `crowdfunding-backend`, conectados mediante la red `hub-network`.

## 7.3. MARCO METODOLÓGICO

### 7.3.1. DIAGRAMA DE ISHIKAWA

El diagrama de Ishikawa es una herramienta que consiste en una gráfica utilizada para identificar, analizar y representar las posibles causas de un problema específico.

En este proyecto se utilizó para analizar la problemática de:

- Baja visibilidad de proyectos.
- Falta de financiamiento.
- Escasa mentoría.

Esto permitió definir la solución basada en una plataforma integrada.

## 7.4. PRUEBAS EN EL DESARROLLO DE SOFTWARE

### 7.4.1. PRUEBAS UNITARIAS

Las pruebas unitarias desempeñan un papel crucial en el control de calidad de cualquier programa. Por lo general, tienen como objetivo la verificación frecuente de diversos componentes, realizándose de manera automática. Permiten aislar fallos rápidamente y asegurar la correcta ejecución del código ante cambios constantes.

En el sistema implementado, las pruebas unitarias se aplican sobre los controladores y servicios de los backends mediante Jest y Supertest:

- **Incuvalab:** pruebas de autenticación (usuario inexistente, contraseña incorrecta, emisión de token con rol), verificación de sesión, validación de la nueva contraseña, registro de usuarios (campos vacíos, contraseña débil, roles privilegiados no registrables, correo duplicado) y control de rol Mentor.
- **Hub Empresarial:** pruebas de inicio de sesión del administrador, verificación de sesión, acceso a rutas protegidas, solicitudes NAE y UMA y CRUD de casos de éxito.

En el frontend se utilizan pruebas con Vitest y Testing Library para las rutas protegidas y el formulario de registro de Incuvalab, y para el cliente de API y la protección del panel del Hub. La lógica propia de la plataforma externa de Crowdfunding queda fuera del alcance de estas pruebas, al tratarse de un sistema de integración y no de desarrollo propio.

### 7.4.2. PRUEBAS DE USABILIDAD

Este método es una de las herramientas más populares para evaluar la experiencia del usuario. Concentra los esfuerzos de evaluación en los aspectos de la funcionalidad que representan más preocupación e incertidumbre con respecto a cómo los interpretará un usuario y así detectar y analizar problemas de uso.

Dado que la plataforma está orientada a estudiantes, mentores e inversionistas, se realizaron pruebas de usabilidad para evaluar la interacción con módulos como la navegación del Hub Empresarial, los carruseles de casos de éxito y los formularios de solicitud de NAE y UMA, el catálogo de cursos, la gestión de mentorías y eventos del módulo Incuvalab, así como el acceso desde el Hub hacia la plataforma externa de Crowdfunding. Estas pruebas permitieron optimizar la experiencia del usuario y garantizar un uso intuitivo del sistema.

### 7.4.3. PRUEBAS DE RENDIMIENTO

Las pruebas de rendimiento son un conjunto de pruebas que permiten medir la velocidad de ejecución de una serie de tareas en un sistema, bajo unas condiciones determinadas.

En este proyecto, las pruebas de rendimiento fueron fundamentales para evaluar el comportamiento de la plataforma ante múltiples usuarios simultáneos, especialmente durante el inicio de sesión, la consulta del catálogo de cursos, la gestión de mentorías, el registro a eventos o la carga de proyectos desde la plataforma externa. Esto permitió garantizar tiempos de respuesta adecuados y una experiencia fluida.

### 7.4.4. PRUEBAS DE INTEGRACIÓN

Las pruebas de integración validan cómo interactúan entre sí diferentes módulos o componentes dentro de un sistema. Su objetivo es identificar fallos en la comunicación entre unidades de código que, individualmente, pueden haber pasado las pruebas unitarias.

En la plataforma implementada, las pruebas de integración se documentan en el apéndice correspondiente y verifican:

- La comunicación del frontend del Hub con su backend (inicio de sesión, solicitudes UMA y NAE y casos de éxito).
- La comunicación del Hub con las APIs de Incuvalab (consulta de mentores) y de Crowdfunding (consulta de proyectos) mediante servicios de solo lectura.
- La comunicación del frontend de Incuvalab con su backend (registro e inicio de sesión, control de acceso por rol, recuperación de contraseña, creación de cursos, mentoría extremo a extremo, eventos y formularios de captación).
- La navegación extremo a extremo del Hub hacia Incuvalab, UMA, NAE y la plataforma externa de Crowdfunding.

Además, se incluyen pruebas de extremo a extremo con Playwright para el inicio de sesión del administrador, el registro e inicio de sesión de Incuvalab, la navegación de páginas, el formulario de contacto, el formulario de revenue, el registro de proyectos (partners), las solicitudes NAE y UMA.

# 8. METODOLOGÍA DE DESARROLLO DE LA PROPUESTA

## 8.1. MÉTODOS Y HERRAMIENTAS DE DESARROLLO

La metodología ágil Scrum es un marco de trabajo ágil que se basa en dividir los proyectos en entregas parciales denominadas sprints, permitiendo suministrar regularmente incrementos funcionales del producto.

El proyecto se desarrolló bajo la metodología ágil Scrum, complementada con Kanban para la gestión visual de tareas mediante herramientas como Trello. Este enfoque iterativo e incremental permitió adaptarse a cambios, fomentar la colaboración y asegurar entregas continuas del sistema.

La arquitectura técnica se basa en el modelo cliente-servidor, separando frontend y backend para garantizar escalabilidad y mantenibilidad.

- **Lenguaje de programación:** JavaScript y TypeScript.
- **Frontend:** React 19 con Vite y Tailwind CSS (Hub con TypeScript e Incuvalab con JavaScript/JSX).
- **Backend:** Node.js con Express 5, para gestionar la lógica del negocio y las APIs REST.
- **Base de datos:** MySQL 8 en contenedores Docker, con una base de datos para el Hub y otra para Incuvalab, para almacenar y organizar la información de usuarios, solicitudes, mentorías, cursos, eventos y formularios de captación.
- **Contenerización:** Docker y Docker Compose.
- **Control de versiones:** Git y GitHub.
- **Gestión de dependencias:** npm.
- **Diseño UI/UX:** Figma.
- **Entorno de desarrollo:** Visual Studio Code.
- **Pruebas:** Jest y Supertest en los backends, Vitest y Testing Library en el frontend, y Playwright para pruebas de extremo a extremo.

## 8.2. FASES DEL DESARROLLO

- **Planificación inicial:** definición de objetivos específicos, alcance y módulos funcionales.
- **Diseño:** elaboración de diagramas UML (casos de uso, clases, componentes, actividades) y prototipos en Figma.
- **Desarrollo iterativo:** implementación de frontend y backend en sprints de dos semanas, con entregables parciales.
- **Pruebas:** validación de usabilidad, pruebas funcionales, pruebas unitarias, de integración y de extremo a extremo, y corrección de errores.
- **Entrega y retroalimentación:** presentación de versiones incrementales a los usuarios para ajustes.
- **Implementación final:** integración de todos los módulos y despliegue de la plataforma con Docker Compose.

## 8.3. ROLES EN SCRUM

- **Product Owner:** define prioridades y objetivos del sistema.
- **Scrum Master:** facilita el proceso ágil y elimina obstáculos.
- **Equipo de desarrollo:** implementa frontend, backend y base de datos.
- **Usuarios clave:** estudiantes, mentores e inversionistas que participan en pruebas de validación.

## 8.4. RELACIÓN CON LOS OBJETIVOS ESPECÍFICOS

| Objetivo específico | Módulo / entregable | Estado en el software terminado |
|---|---|---|
| OE1. Registro y autenticación con roles | Incuvalab (auth, usuarios) y autenticación del administrador del Hub | Implementado |
| OE2. Hub Empresarial central y panel administrativo | Hub frontend, Hub backend, base de datos y panel `/admin` | Implementado |
| OE3. Módulo UMA | Página informativa, carrusel administrable, formulario y administración de solicitudes | Implementado |
| OE4. Módulo NAE | Carrusel administrable, formulario y administración de solicitudes | Implementado |
| OE5. Mentoría e incubación | Mentees, asignaciones por fases, archivos, entregas y reporte de mentees | Implementado |
| OE6. Formación MOOC | Catálogo, detalle, diapositivas, constructor de cursos y "Mis cursos" | Implementado |
| OE7. Contenidos, eventos y formularios | Mentores, inspiring, challengers, empresas/servicios, eventos con asistencia, contacto, revenue y partners | Implementado (partners solo alta) |
| OE8. Integración de Crowdfunding | Redirección y consulta de solo lectura de proyectos | Implementado como integración externa |

# 9. MARCO METODOLÓGICO DE LA INVESTIGACIÓN

## 9.1. ENFOQUE DE INVESTIGACIÓN

Los métodos mixtos (MM) combinan la perspectiva cuantitativa y cualitativa en un mismo estudio, con el objetivo de profundizar el análisis en situaciones donde las preguntas de investigación son complejas.

El presente estudio adopta un enfoque mixto, combinando métodos cualitativos y cuantitativos para lograr un análisis integral de la problemática identificada. Este enfoque permite evaluar tanto la percepción de los estudiantes, mentores e inversionistas, como obtener datos medibles sobre el nivel de aceptación e impacto de la plataforma digital implementada.

### 9.1.1. ENFOQUE CUALITATIVO

El enfoque cualitativo se aplicó mediante las preguntas abiertas incluidas en la encuesta estructurada, cuyo espacio de respuesta libre permitió recopilar las opiniones, sugerencias y experiencias de los usuarios con sus propias palabras. Complementariamente, la observación directa durante las pruebas del sistema permitió registrar cómo interactúan los usuarios con la plataforma y qué dificultades encuentran. Esto permitió comprender las necesidades, expectativas y percepciones de los actores involucrados respecto al uso de un hub empresarial universitario que integra funcionalidades como mentoría, incubación y financiamiento colectivo.

### 9.1.2. ENFOQUE CUANTITATIVO

El enfoque cuantitativo se implementó mediante la aplicación de encuestas estructuradas con preguntas cerradas y escalas de Likert. Este método permitió medir de manera objetiva el nivel de interés, aceptación y satisfacción de los usuarios frente a la plataforma implementada, así como evaluar su impacto en la visibilidad y desarrollo de los emprendimientos.

## 9.2. TIPO DE INVESTIGACIÓN

La importancia de identificar las metodologías de investigación se basa en que los datos que se recogen sean fiables y válidos para la respuesta final.

El estudio corresponde a una investigación aplicada, al desarrollar una solución tecnológica para mejorar la visibilidad, mentoría y financiamiento de proyectos universitarios. También es una investigación descriptiva, pues analiza las necesidades y percepciones de los usuarios para comprender la situación actual y evaluar resultados tras la implementación del sistema.

### 9.2.1. INVESTIGACIÓN APLICADA

Se orienta al desarrollo de una plataforma digital tipo hub empresarial universitario que integra en un solo sistema funcionalidades como captación de solicitudes, mentoría, incubación por fases, cursos de formación, eventos y acceso a financiamiento colectivo mediante una plataforma externa, con el objetivo de mejorar el ecosistema emprendedor dentro de la universidad.

### 9.2.2. INVESTIGACIÓN DESCRIPTIVA

Se considera descriptiva, ya que analiza las características, necesidades y comportamiento de los usuarios (estudiantes, mentores e inversionistas) en relación con el uso de herramientas digitales para la gestión, promoción y financiamiento de proyectos emprendedores.

## 9.3. MÉTODO DE INVESTIGACIÓN

El método consiste en la selección de las operaciones intelectuales y físicas que se desarrollan para llevar a cabo una investigación; el método no se inventa, es el objeto a seguir o problema de estudio a resolver, que se determina por el objeto o problema.

En el presente proyecto se combinaron métodos teóricos y empíricos, de manera complementaria, con el propósito de fundamentar el diseño de la plataforma digital y comprobar su pertinencia en un contexto real de aplicación. Esta articulación metodológica permitió abordar de forma integral tanto la comprensión del problema como el desarrollo de la solución, en el marco de una investigación aplicada, de alcance descriptivo y de tipo exploratorio.

### 9.3.1. MÉTODOS TEÓRICOS

**Revisión bibliográfica:** es un análisis y síntesis exhaustiva de la investigación existente sobre el tema, que establece la base para el propio trabajo académico. En este proyecto se empleó para construir el marco conceptual y técnico, revisando libros, artículos científicos y publicaciones sobre emprendimiento universitario, plataformas digitales, mentoría virtual y financiamiento colectivo (crowdfunding).

**Análisis documental:** técnica metodológica clave utilizada en diversas disciplinas científicas. Se aplicó al estudio de modelos existentes de incubadoras, aceleradoras y plataformas digitales de emprendimiento, así como a reportes de los programas NAE, UMA e Incuvalab, con el propósito de identificar buenas prácticas y precisar el alcance funcional del Hub Empresarial.

**Revisión normativa:** vertiente especializada dentro del método de revisión bibliográfica o documental. Se realizó revisando leyes, reglamentos y lineamientos institucionales relacionados con el uso de herramientas digitales, la protección de datos y el comercio electrónico en Bolivia, con el fin de asegurar que la plataforma se enmarque en los requisitos legales y regulatorios vigentes.

### 9.3.2. MÉTODOS EMPÍRICOS

**Encuesta:** se aplicó a estudiantes emprendedores, mentores e inversionistas/colaboradores de la Facultad de Ciencias Empresariales, con el fin de identificar sus necesidades y validar el nivel de aceptación de la propuesta del Hub Empresarial.

**Observación:** se utilizó durante las pruebas del sistema funcional, para documentar patrones de uso, dificultades y tiempos de interacción de los usuarios con los distintos módulos de la plataforma, complementando los resultados obtenidos mediante las encuestas.

**Análisis de métricas digitales:** se empleó mediante los paneles administrativos del Hub y de Incuvalab para analizar indicadores como las solicitudes recibidas en UMA y NAE, los casos de éxito registrados, los mentores disponibles, el avance de los mentees por fase, los registros a eventos y las solicitudes de revenue, lo que permitió validar en condiciones reales la pertinencia de la solución propuesta.

## 9.4. TÉCNICAS DE RECOLECCIÓN DE DATOS

**Encuesta estructurada:** se aplicó en dos momentos: antes del desarrollo del sistema, para medir el interés inicial en la solución propuesta, y después de su desarrollo, para evaluar su utilidad, facilidad de uso y nivel de aceptación. Cada encuesta incluyó preguntas cerradas con escala de Likert, para obtener datos cuantitativos, y un espacio de respuesta abierta para comentarios, sugerencias o recomendaciones.

**Observación directa:** se aplicó durante las pruebas del sistema funcional, para registrar las dificultades, los tiempos de interacción y los patrones de uso de los usuarios con los módulos del Hub, UMA, NAE e Incuvalab, que no se reflejan en las encuestas.

**Análisis de indicadores de uso mediante paneles administrativos:** se aplicó mediante los paneles administrativos del Hub Empresarial y de Incuvalab, recolectando la cantidad de solicitudes recibidas en NAE y UMA, los casos de éxito registrados, los mentores registrados en Incuvalab, el avance de los mentees por fase, los registros a eventos, las solicitudes de revenue y los proyectos de la plataforma de Crowdfunding consultados en modo de solo lectura.

## 9.5. POBLACIÓN Y MUESTRA

La población objeto de este estudio, entendida como aquella sobre la cual se recolectarán los datos para el análisis, se diferencia de la población beneficiaria del sistema —que corresponde a todos los usuarios potenciales de la plataforma una vez implementada (estudiantes emprendedores, mentores, inversionistas/colaboradores y administrativos)— y está conformada por dos grupos:

- Estudiantes universitarios emprendedores de la Facultad de Ciencias Empresariales, que desarrollan o han desarrollado proyectos innovadores dentro de los programas NAE, UMA e Incuvalab.
- Mentores, administrativos de los programas de apoyo al emprendimiento (NAE, UMA e Incuvalab) e inversionistas/colaboradores vinculados al ecosistema emprendedor de la universidad.

La muestra total se definió en 30 participantes, determinada por criterio del investigador considerando la factibilidad del estudio y la disponibilidad de los actores del ecosistema emprendedor. Dado que se emplean dos técnicas de recolección de datos, la muestra se distribuye de forma diferenciada entre ellas:

- **Muestra para la encuesta:** 20 estudiantes universitarios emprendedores, seleccionados mediante muestreo no probabilístico por conveniencia, aprovechando su accesibilidad y disposición para responder el cuestionario durante las actividades de los programas NAE, UMA e Incuvalab.
- **Muestra para la entrevista:** 10 participantes, conformados por mentores, administrativos de los programas de apoyo e inversionistas/colaboradores, seleccionados mediante muestreo no probabilístico por bola de nieve, iniciando con contactos institucionales cercanos que permitieron identificar a otros actores clave con perfiles similares (experiencia en mentoría, gestión de programas o inversión en proyectos universitarios).

Ambas técnicas de muestreo facilitaron el acceso a una muestra relevante para los objetivos del estudio, permitiendo recopilar información de actores reales del ecosistema emprendedor universitario en el que se aplicó la plataforma propuesta.

## 9.6. HERRAMIENTAS DE INFORMACIÓN

- Google Forms (encuestas).
- Excel (análisis de datos).
- Sistema del Hub Empresarial (para métricas internas).
- Paneles administrativos del Hub y de Incuvalab (listados y reportes de avance).

## 9.7. FUENTES DE INFORMACIÓN

- **Primarias:** datos recolectados directamente mediante encuestas y entrevistas aplicadas a estudiantes emprendedores, mentores, inversionistas/colaboradores y administrativos de los programas NAE, UMA e Incuvalab de la Facultad de Ciencias Empresariales de la Universidad Privada del Valle.
- **Secundarias:** libros, artículos científicos, tesis y trabajos de investigación relacionados con el emprendimiento universitario, las plataformas digitales, la innovación tecnológica y el crowdfunding.
- **Terciarias:** artículos de revistas y publicaciones digitales especializadas en transformación digital, emprendimiento e innovación.

# 10. ANEXO: MATRIZ DE ACTUALIZACIÓN RESPECTO AL PROTOTIPO

Esta matriz resume qué cambió entre el perfil del prototipo y el software terminado. Sirve para justificar la actualización de objetivos y módulos.

| Elemento del perfil prototipo | Situación en el software terminado | Acción aplicada en este documento |
|---|---|---|
| Objetivo específico de registro y autenticación | Implementado en Incuvalab con bcrypt, JWT, roles, verificación de sesión y recuperación de contraseña | Se mantiene y se precisa el alcance real |
| Objetivo específico del Hub Empresarial | Implementado con frontend, backend Express/MySQL, panel administrativo y vistas de integración | Se mantiene y se detalla el panel y sus pestañas |
| Objetivo específico de UMA y NAE | Implementados con carruseles administrables y formularios persistentes | Se separan en dos objetivos (OE3 y OE4) para mayor claridad |
| Objetivo específico de Incuvalab | Implementado con autenticación, MOOC, mentoría por fases y gestión de contenidos | Se amplía en tres objetivos: mentoría (OE5), MOOC (OE6) y contenidos/eventos/formularios (OE7) |
| Objetivo específico de Crowdfunding | Integración externa con redirección y consulta de solo lectura | Se mantiene (OE8) y se aclara que no es desarrollo propio |
| Módulo de eventos | No descrito en el prototipo; el software incluye gestión de eventos, inscripción y cancelación de asistencia, y panel de registros | Se incorpora en OE7 y en la sección 5.4.4 |
| Módulo de reportes de mentees | No descrito en el prototipo; el software incluye reporte de avance por fase y estado de entregas | Se incorpora en OE5 y en la sección 5.4.5 |
| Formulario de Revenue | El prototipo solo registraba el alta; el software incluye listado y eliminación desde el panel | Se actualiza la sección 5.4.4 y se elimina la limitación correspondiente |
| Formulario de Partners | Solo alta en el software terminado | Se mantiene como limitación explícita |
| Challengers e Inspiring talks | El prototipo los mencionaba como contenido; el software incluye vistas públicas y administración | Se detallan en OE7 y en la sección 5.4.4 |
| Constructor de cursos y "Mis cursos" | No descritos en el prototipo; el software los implementa | Se incorporan en OE6 y en la sección 5.4.2 |
| Pruebas | El prototipo describía pruebas previstas; el software cuenta con Jest/Supertest, Vitest/Testing Library y Playwright | Se actualiza la sección 7.4 con las pruebas reales |
| Limitaciones | El prototipo enumeraba pendientes que ya fueron resueltos o matizados | Se actualiza la sección 5.4.6 con las limitaciones vigentes |

## 10.1. Limitaciones vigentes que se mantienen

- Inscripción a cursos no persistida en el backend.
- Cuestionarios resueltos en el cliente sin registro de calificación.
- Recuperación de contraseña sin envío de correo real.
- Autorización de rol no aplicada en todas las rutas de contenidos del backend.
- Roles Mentor y Administrador asignados manualmente en la base de datos.
- Formulario de Partners solo con alta.
- Crowdfunding como sistema externo, sin gestión de transacciones.

## 10.2. Conclusión de la actualización

El software terminado confirma el objetivo general del proyecto y amplía el alcance del prototipo con módulos que no estaban completamente descritos: eventos con inscripción y asistencia, reporte de mentees, administración de solicitudes de revenue, vistas públicas de challengers e inspiring talks, constructor de cursos y "Mis cursos". Por ello, los objetivos específicos se reorganizan en ocho enunciados que cubren la totalidad de los módulos implementados y permiten documentar el perfil actualizado con correspondencia directa entre objetivo, módulo y estado del software.
