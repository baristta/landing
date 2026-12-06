# Baristta

**Author / Autor:** Romaldy Minaya

The bilingual landing site for Baristta Core, built with Laravel 13, Inertia 3, Vue 3 and Tailwind CSS 4. The home page (`/`) introduces the platform, Axis AI and the team. The dedication to the developers’ children is at `/honorary-dedication`. English is the default, and the language selector remembers the visitor’s choice.

## Local development

Use PHP 8.4 with SQLite support, Composer, Node.js and npm. From a fresh checkout, run:

```sh
composer setup
composer run dev
```

The setup script installs dependencies, prepares the environment, runs the database migrations and builds the frontend. With Laravel Herd serving the site, use `npm run dev` for frontend development.

## Español

Este sitio presenta Baristta Core, Axis AI y el equipo de desarrollo. La portada está en `/` y la dedicatoria a nuestros hijos está en `/honorary-dedication`. El idioma inicial es inglés. Puedes elegir español desde el encabezado.

Para trabajar en local, instala PHP 8.4 con soporte para SQLite, Composer, Node.js y npm. Desde una copia nueva del proyecto, ejecuta los dos comandos de arriba. Si usas Laravel Herd para servir el sitio, inicia Vite con `npm run dev`.

## Project commands / Comandos del proyecto

| Command               | English                                              | Español                                                               |
| --------------------- | ---------------------------------------------------- | --------------------------------------------------------------------- |
| `npm run build`       | Build frontend assets                                | Compilar los recursos del frontend                                    |
| `npm run types:check` | Check Vue and TypeScript types                       | Comprobar los tipos de Vue y TypeScript                               |
| `composer test`       | Run PHP formatting checks, static analysis and tests | Verificar el formato PHP, ejecutar el análisis estático y las pruebas |

## License / Licencia

This landing site is distributed under the [MIT License](LICENSE).

Este sitio se distribuye bajo la [licencia MIT](LICENSE).
