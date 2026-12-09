// Base reservada para el inicio de sesión (todavía no se usa).
//
// La web de Tarima hoy es pública (solo descargas). Cuando se quiera un área
// con login — por ejemplo, para administrar la cuenta, ver las canciones o
// gestionar equipos desde el navegador — se conecta a la misma cuenta de
// Supabase de la app, usando las variables de entorno de abajo.
//
// Para activarlo:
//  1. Poner en Vercel las variables NEXT_PUBLIC_SUPABASE_URL y
//     NEXT_PUBLIC_SUPABASE_ANON_KEY (ver .env.example).
//  2. Agregar el cliente de Supabase y las rutas /api/auth/*.
//  3. Reusar la función "Licencia" del servidor para validar el acceso.
//
// Mientras tanto, esto solo expone la configuración, sin exponer secretos.

export const authConfig = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
  get habilitado() {
    return this.supabaseUrl.length > 0 && this.supabaseAnonKey.length > 0;
  },
};
