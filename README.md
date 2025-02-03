
# Frontend - Integración de Mercado Pago

Este repositorio contiene el código del frontend para integrar Mercado Pago en una aplicación de ejemplo. El proyecto utiliza Angular y se centra en la creación de un carrito de compras, generación de preferencias de pago y la implementación del botón de pago de Mercado Pago.

## Requisitos previos

Antes de comenzar, asegúrate de tener instalados los siguientes elementos:

- [Node.js](https://nodejs.org/) (LTS version recomendada)
- [Angular CLI](https://angular.io/cli)
- Acceso a [Mercado Pago](https://www.mercadopago.com.uy/developers) para obtener las claves necesarias para la integración.

## Instalación

1. **Clona el repositorio:**

   ```bash
   git clone git clone https://bitbucket.org/sebaualde/mp-front-angular.git
   cd mp-front-angular
   ```

2. **Instala las dependencias del proyecto:**

   ```bash
   npm install
   ```

3. **Configura tu archivo `environment.ts`:**

   - En la carpeta `src/environments/`, edita el archivo `environment.ts` y agrega la clave pública de Mercado Pago y la URL de tu backend:

   ```typescript
   export const environment = {
     production: false,
     mercadoPago: {
       publicKey: 'TU_CLAVE_PUBLICA',
     },
     backendUrl: 'https://tu-backend-url',
   };
   ```

## Funcionalidades

- **Carrito de Compras:** Simula un carrito con productos seleccionados aleatoriamente para fines de prueba.
- **Generación de Preferencia de Pago:** Enlaza el frontend con el backend para crear preferencias de pago a través de la API de Mercado Pago.
- **Botón de Pago:** Utiliza el SDK de Mercado Pago para generar un botón de pago en el frontend y realizar el pago de manera segura.

## Uso

1. **Inicia el servidor de desarrollo:**

   ```bash
   ng serve
   ```

2. **Accede a la aplicación en:**

   [http://localhost:4200](http://localhost:4200)

3. **Realiza pruebas:** Agrega productos al carrito y haz clic en el botón de pago para completar la integración con Mercado Pago.

## Estructura del Proyecto

- **src/app:** Contiene la lógica principal de la aplicación, incluyendo el carrito de compras, las interfaces y el servicio que interactúa con el backend.
- **src/environments:** Configuraciones de entorno para desarrollo y producción, incluyendo las claves de Mercado Pago y la URL del backend.
- **public/index.html:** Contiene la integración del script de Mercado Pago que permite generar el botón de pago.

## Notas Importantes

- **CORS:** Asegúrate de tener configurado correctamente CORS en tu backend para que las solicitudes desde el frontend funcionen sin problemas.
- **Entorno de Producción:** Si estás trabajando en un entorno de producción, asegúrate de actualizar las configuraciones en el archivo `environment.prod.ts` con las claves adecuadas de Mercado Pago.

## Enlaces útiles

- [Documentación oficial de Mercado Pago](https://www.mercadopago.com.uy/developers/es/docs/checkout-pro/integrate-checkout-pro/web#editor_3)
- [Angular CLI](https://angular.io/cli)

---

¡Con esto, tu frontend estará listo para interactuar con Mercado Pago! Si tienes alguna pregunta o encuentras algún problema, no dudes en revisar la documentación oficial o abrir un issue en este repositorio.