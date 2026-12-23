# Chifa Mi Hogar

Plataforma web de pedidos para el restaurante **Chifa Mi Hogar**: carta en línea, carrito, seguimiento del pedido, reparto y panel de administración.

![Laravel](https://img.shields.io/badge/Laravel_12-0B111C?style=for-the-badge&logo=laravel&logoColor=FF2D20)
![PHP](https://img.shields.io/badge/PHP_8.2+-0B111C?style=for-the-badge&logo=php&logoColor=8993BE)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0B111C?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![WhatsApp](https://img.shields.io/badge/WhatsApp_API-0B111C?style=for-the-badge&logo=whatsapp&logoColor=25D366)

## Funciones

| Área | Qué incluye |
| :-- | :-- |
| **Clientes** | Catálogo, combos con horario, adicionales, checkout, seguimiento del pedido y calificaciones |
| **Cuentas** | Acceso con correo, Google o Facebook, perfil y recuperación de contraseña |
| **Reparto** | Asignación de repartidores, ubicación en el mapa y confirmación de entrega |
| **Administración** | Pedidos, ventas rápidas, productos, banners, clientes, temas visuales y datos legales |
| **WhatsApp** | Avisos de pedidos y comandos para administradores autorizados |
| **Promociones** | Campañas de referidos y cupones personales |

## Instalación

Requiere PHP 8.2 o superior, Composer y Node.js.

```bash
git clone https://github.com/Jesuuss23/chifa-mi-hogar.git
cd chifa-mi-hogar
composer setup
```

`composer setup` instala las dependencias, crea el archivo `.env`, genera la clave, ejecuta las migraciones y compila la interfaz. Completa después tus credenciales en `.env`.

```bash
composer dev    # servidor, colas, registros y Vite
composer test   # pruebas automatizadas
```

## Seguridad

- Las credenciales van solo en `.env`, que no se versiona.
- Las bases de datos y sus copias de seguridad **nunca se suben al repositorio**. `.gitignore` bloquea los archivos `.sqlite` y `.dump`, los `.sql` de la raíz y la carpeta `backups`.
- Antes de publicar, revisa la configuración con `php artisan app:check-deployment`.

## Documentación

La carpeta [`docs/`](docs) explica cada módulo. Buenos puntos de partida:

- [Validación del despliegue](docs/deployment-validation.md)
- [Revisión de seguridad](docs/security-review-2026-11-15.md)
- [API para la aplicación móvil](docs/admin-mobile-api.md)

## Autor

**Jesús Carhuancho** · [GitHub](https://github.com/Jesuuss23) · [LinkedIn](https://www.linkedin.com/in/jesus-carhuancho-7557723b9)
