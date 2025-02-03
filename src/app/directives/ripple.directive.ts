import { isPlatformServer } from '@angular/common';
import {
  Directive,
  ElementRef,
  HostListener,
  inject,
  PLATFORM_ID,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[surRipple]',
  standalone: true,
})
export class RippleDirective {
  private platform = inject(PLATFORM_ID);
  private el: ElementRef = inject(ElementRef);
  private renderer: Renderer2 = inject(Renderer2);

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent) {
    //esto es para no generar el ripple en el server ssr solo en el browser cliente, y si ya hay una animación en curso no hacer nada
    if (isPlatformServer(this.platform)) {
      return;
    }

    this.injectRippleStyles();

    const element = this.el.nativeElement;
    element.classList.add('show-ripple');

    const ripple = this.createRipple(event, element);
    element.appendChild(ripple);

    ripple.addEventListener('animationend', () => {
      ripple.remove();
    });
  }

  /**
   * Crea un elemento visual que representa el efecto de ripple en el punto de clic.
   *
   * @param event - El evento de clic del ratón.
   * @param element - El elemento HTML en el que se aplicará el efecto ripple.
   * @returns The HTMLElement representing the ripple effect.
   */
  private createRipple(event: MouseEvent, element: HTMLElement): HTMLElement {
    const ripple = this.renderer.createElement('span');
    ripple.classList.add('ripple');

    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;

    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

    return ripple;
  }

  /**
   * Inyecta los estilos CSS necesarios para el efecto de ripple en el documento si aún no existen.
   * Los estilos incluyen:
   * - `.show-ripple`: Estilo básico para el elemento que tendrá el efecto de ripple.
   * - `.ripple`: Estilo para el span que representa el efecto de ripple.
   * - `@keyframes ripple-animation`: Animación para el efecto de ripple.
   * @private
   * @returns {void}
   */
  private injectRippleStyles(): void {
    if (this.rippleStylesExist()) return;

    this.addRippleStyles();
  }

  /**
   * Genera un string con los estilos CSS necesarios para aplicar un efecto de ripple.
   *
   * @returns {string} Un string que contiene los estilos CSS para el efecto de ripple.
   *
   * Los estilos incluyen:
   * - `.show-ripple`: Estilo básico para el elemento que tendrá el efecto de ripple.
   * - `.ripple`: Estilo para el span que representa el efecto de ripple.
   * - `@keyframes ripple-animation`: Animación para el efecto de ripple.
   */
  private getRippleStyles(): string {
    return `
      /* Basic style for the element */
      .show-ripple {
        position: relative;
        overflow: hidden;
        cursor: pointer;
        outline: none;
      }

      /* Style for the ripple span */
      .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.4s linear;
        pointer-events: none;
        z-index: 0;
      }

      @keyframes ripple-animation {
        to {
          transform: scale(4);
          opacity: 0;
        }
      }
    `;
  }

  /**
   *
   * Este método crea un elemento `<style>`, establece su contenido con los estilos del efecto ripple,
   * y lo agrega al encabezado del documento. Utiliza Renderer2 de Angular para asegurar la compatibilidad
   * con el motor de renderizado de Angular.
   *
   * @private
   */
  private addRippleStyles() {
    const styleElement = this.renderer.createElement('style');
    this.renderer.appendChild(
      styleElement,
      this.renderer.createText(this.getRippleStyles())
    );
    this.renderer.appendChild(document.head, styleElement);
  }

  /**
   * Comprueba si los estilos CSS para el efecto ripple ya existen en el documento.
   *
   * @returns {boolean} - `true` si los estilos para el efecto ripple existen, `false` en caso contrario.
   */
  private rippleStylesExist(): boolean {
    const rippleStyles = document.head.querySelector('style')?.textContent;
    return rippleStyles?.includes('.show-ripple') ?? false;
  }
}
