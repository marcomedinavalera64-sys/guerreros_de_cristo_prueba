# Guerreros de Cristo — Control de Rifas y Ventas 🎗️

Este es el proyecto web para la gestión de rifas, registro de ventas y administración de usuarios para el grupo juvenil **Guerreros de Cristo** (Cajamarca, Perú).

El proyecto está diseñado para funcionar en dos modos:
1. **Modo Local (Demo)**: Funciona directamente sin base de datos, usando credenciales y datos precargados en memoria (`sessionStorage`). Excelente para pruebas inmediatas.
2. **Modo Real (Supabase)**: Conexión en la nube con Supabase para persistencia de datos reales de boletos, solicitudes y perfiles de usuario.

---

## 📂 Estructura del Proyecto

* **Páginas Principales**:
  * [index.html](file:///c:/Users/Jhacksot/ZCodeProject/guerreros-de-cristo/index.html): Sitio web principal para el público.
  * [panel.html](file:///c:/Users/Jhacksot/ZCodeProject/guerreros-de-cristo/panel.html): Panel principal del integrante y administrador.
  * [login.html](file:///c:/Users/Jhacksot/ZCodeProject/guerreros-de-cristo/login.html): Pantalla de inicio de sesión.
  * [registro.html](file:///c:/Users/Jhacksot/ZCodeProject/guerreros-de-cristo/registro.html): Formulario de solicitud de acceso para nuevos integrantes.
  * [rifa.html](file:///c:/Users/Jhacksot/ZCodeProject/guerreros-de-cristo/rifa.html): Página pública de consulta de boletos de la rifa.

* **Archivos CSS (Estilos)**:
  * `css/styles.css`: Estilos del sitio web principal y formularios compartidos de autenticación.
  * `css/panel.css`: Estilos específicos del Dashboard (panel del integrante/admin).

* **Archivos JS (Lógica)**:
  * `js/supabase-client.js`: Configuración de la URL y API Key de Supabase.
  * `js/auth.js`: Control de login, registro de solicitudes y sesiones locales.
  * `js/panel.js`: Operaciones de venta de boletos, sorteo, filtros y panel administrativo.

---

## 🔑 Credenciales Locales Configuradas (Modo Demo)

Para probar la plataforma localmente (sin configurar Supabase), puedes iniciar sesión con las siguientes credenciales en `/login.html`:

1. **Marco Medina (Administrador)**
   * **Usuario**: `marco medina` *(o `MarcoMedina`)*
   * **Contraseña**: `marco medina`
   * **Permisos**: Acceso total al panel de administración y al detalle de todas las ventas.

2. **Jhack (Administrador)**
   * **Usuario**: `Jhack` *(o `Jhacksot`)*
   * **Contraseña**: `60670806`
   * **Permisos**: Acceso total.

3. **Usuario de Prueba (Integrante común)**
   * **Usuario**: `prueba`
   * **Contraseña**: `prueba123`
   * **Permisos**: Permiso limitado. No tiene acceso al menú de Administración ni a la tabla de detalle de ventas de otros usuarios.

---

## ⚙️ Configuración de Supabase (Pasar a Producción)

Para conectar el proyecto a una base de datos real en Supabase, sigue estos pasos:

1. **Crear el proyecto**: Ve a [Supabase](https://supabase.com/) y crea un nuevo proyecto.
2. **Ejecutar el esquema**: Copia el código SQL que está dentro del archivo `supabase/schema.sql` y pégalo en el **SQL Editor** de tu panel de Supabase. Ejecútalo para crear las tablas (`boletos`, `perfiles`, `solicitudes_boletos`) y las políticas de seguridad (RLS).
3. **Vincular las credenciales**:
   * Abre el archivo `js/supabase-client.js`.
   * Reemplaza las variables `SUPABASE_URL` y `SUPABASE_ANON_KEY` con las credenciales de tu proyecto (las encuentras en *Project Settings* ➔ *API* en Supabase).
4. **Verificación**: Al detectar credenciales válidas en `supabase-client.js`, la web pasará automáticamente a usar datos reales de la base de datos en lugar de la simulación.

---

## 🚀 Cambios y Mejoras Recientes

* **Restricción de Ventas**: La tabla "Registro y Detalle de Ventas" en el panel ahora es confidencial. Se añadió la clase `.admin-only-block` para que **únicamente los administradores** puedan verla. Los integrantes estándar sólo verán el mapa de boletos y el formulario de registro.
* **Corrección de Diseño**: Se reparó un error visual en el formulario de registro (`/registro.html`) donde el campo "Confirmar Contraseña" se salía del recuadro en pantallas medianas y grandes debido a la falta de escalado responsivo.
* **Consistencia de Nombres**: Se unificaron los nombres de los vendedores en los datos locales precargados a `Marco Medina` y `Jhack` para evitar confusiones de autoría al probar el dashboard.
