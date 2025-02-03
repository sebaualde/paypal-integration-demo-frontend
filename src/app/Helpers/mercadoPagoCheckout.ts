import { Renderer2 } from '@angular/core';
import { environment } from '../../environments/environment';

declare const MercadoPago: any;
let mp: any;

export function loadMercadoPagoScriptV2(renderer: Renderer2): void {
  let scriptElement: HTMLScriptElement = renderer.createElement('script');
  scriptElement.src = 'https://sdk.mercadopago.com/js/v2';
  scriptElement.type = 'text/javascript';
  scriptElement.async = true;
  scriptElement.defer = true;

  scriptElement.onload = () => {
    mp = new MercadoPago(environment.mercadoPagoPublicKey, {
      locale: 'es-UY',
    });
  };

  renderer.appendChild(document.body, scriptElement);
}

export function createMercadoPagoButtonV2(preferenceId: string): void {
  if (!mp) {
    console.error('MercadoPago is not initialized');
    return;
  }

  mp.bricks().create('wallet', 'wallet_container', {
    initialization: {
      redirectMode: 'self',
      preferenceId: preferenceId,
    },
    customization: {
      texts: {
        action: 'pay',
        valueProp: 'security_safety',
        theme: 'default',
      },
      visual: {
        hideValueProp: false,
        buttonBackground: 'default', // default, black, blue, white
        valuePropColor: 'grey', // grey, white
        buttonHeight: '48px', // min 48px - max free
        borderRadius: '50px',
        verticalPadding: '16px', // min 16px - max free
        horizontalPadding: '0px', // min 0px - max free
      },
      checkout: {
        theme: {
          elementsColor: '#4287F5', // color hex code
          headerColor: '#4287F5', // color hex code
        },
      },
    },
  });
}

export function createMercadoPagoButtonV1(
  preferenceId: string,
  renderer: Renderer2
): void {
  const container1 = document.getElementById('checkout_container');
  if (container1) {
    const scriptElement: HTMLScriptElement = renderer.createElement('script');
    scriptElement.src =
      'https://www.mercadopago.com.uy/integrations/v1/web-payment-checkout.js';
    scriptElement.type = 'text/javascript';
    scriptElement.async = true;
    scriptElement.defer = true;
    scriptElement.setAttribute('data-preference-id', preferenceId);
    renderer.appendChild(container1, scriptElement);
  }
}
