
# Frontend - Integración de PayPal

Este repositorio contiene el código del frontend para integrar PayPal en una aplicación de ejemplo. El proyecto utiliza Angular y se centra en la creación de un carrito de compras, generación de órdenes de pago y la implementación del sistema de pagos de PayPal.

## Requisitos previos

Antes de comenzar, asegúrate de tener instalados los siguientes elementos:

- [Node.js](https://nodejs.org/) (LTS version recomendada)
- [Angular CLI](https://angular.io/cli)
- Acceso a [PayPal Developer](https://developer.paypal.com/) para obtener las credenciales necesarias para la integración.

## Instalación

1. **Clona el repositorio:**

   ```bash
   git clone https://github.com/sebaualde/paypal-integration-demo-frontend.git
   cd paypal-integration-demo-frontend
   ```

2. **Instala las dependencias del proyecto:**

   ```bash
   npm install
   ```

3. **Configura tu archivo `environment.ts`:**

   - En la carpeta `src/environments/`, edita el archivo `environment.ts` y agrega la URL de tu backend:

   ```typescript
   export const environment = {
     production: false,
     apiUrl: 'https://localhost:7255', // URL de tu backend API
   };
   ```

   **Nota:** Las credenciales de PayPal (Client ID y Client Secret) deben configurarse en el backend por seguridad.

## Funcionalidades

- **Carrito de Compras:** Simula un carrito con productos seleccionados aleatoriamente para fines de prueba.
- **Integración con PayPal:** Enlaza el frontend con el backend para crear órdenes de pago a través de la API de PayPal.
- **Flujo de Pago Completo:** Implementa el flujo completo de PayPal incluyendo creación de orden, aprobación y captura de pago.
- **Páginas de Estado:** Incluye páginas para manejar diferentes estados del pago (éxito, pendiente, fallo).

## Uso

1. **Inicia el servidor de desarrollo:**

   ```bash
   ng serve
   ```

2. **Accede a la aplicación en:**

   [http://localhost:4200](http://localhost:4200)

3. **Realiza pruebas:** Agrega productos al carrito y procede con el flujo de pago de PayPal para completar la integración.

## Estructura del Proyecto

- **src/app:** Contiene la lógica principal de la aplicación, incluyendo el carrito de compras, las interfaces de PayPal y el servicio que interactúa con el backend.
- **src/app/Interfaces:** Define las interfaces para PayPal (monedas soportadas, enlaces de pago, productos).
- **src/app/Pages:** Contiene las páginas para manejar los diferentes estados del flujo de pago (success, failure, pending).
- **src/environments:** Configuraciones de entorno para desarrollo y producción, incluyendo la URL del backend API.

## Notas Importantes

- **CORS:** Asegúrate de tener configurado correctamente CORS en tu backend para que las solicitudes desde el frontend funcionen sin problemas.
- **Entorno de Producción:** Si estás trabajando en un entorno de producción, asegúrate de actualizar las configuraciones en el archivo `environment.ts` con la URL correcta de tu API de producción.
- **Credenciales de PayPal:** Las credenciales de PayPal (Client ID y Client Secret) deben manejarse únicamente en el backend por razones de seguridad.

## Enlaces útiles

- [Documentación oficial de PayPal](https://developer.paypal.com/docs/)
- [PayPal REST API](https://developer.paypal.com/docs/api/overview/)
- [Angular CLI](https://angular.io/cli)

---

¡Con esto, tu frontend estará listo para interactuar con PayPal! Si tienes alguna pregunta o encuentras algún problema, no dudes en revisar la documentación oficial o abrir un issue en este repositorio.
