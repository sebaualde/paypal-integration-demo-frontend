import { Component } from '@angular/core';

@Component({
  selector: 'sursoft-loader',
  imports: [],
  template: `
    <div class="splash-screen">
      <div class="splash-logo">
        <!-- Aquí puedes colocar el logotipo de carga si lo tienes -->
        <img src="logonegro.png" alt="Logo de carga" />
      </div>
      <div class="splash-loader"></div>
    </div>
  `,
  styles: `
    img{
      width: 100px;
      height:100px;
      border-radius: 50%;
      object-fit: contain;
    }

    .splash-logo {
      left: 50%;
      top: 50%;
      margin-left: -49px;
      margin-top: -49px;
      z-index: 2;
      position: absolute;
    }

    .splash-loader,
    .splash-loader:before,
    .splash-loader:after {
      left: 50%;
      top: 50%;
      margin-left: -45px;
      margin-top: -45px;
      position: absolute;
      vertical-align: middle;
      background:rgb(9, 27, 41);
      width: 90px;
      height: 90px;
      border-radius: 50%;
      z-index: 1;
    }

    .splash-loader {
        background: transparent;
    }

    .splash-loader:before {
      content: "";
      animation: bounce 1.5s infinite;
    }
    .splash-loader:after {
      content: "";
      animation: bounce 1.5s -0.4s infinite;
    }

    @keyframes bounce {
            0% {
            transform: scale(0.3);
            -webkit-transform: scale(0.3);
            opacity: 1;
        }
        100% {
            transform: scale(2);
            -webkit-transform: scale(2);
            opacity: 0;
        }
    }

    @-webkit-keyframes bounce {
        0% {
            transform: scale(0.3);
            -webkit-transform: scale(0.3);
            opacity: 1;
        }
        100% {
            transform: scale(2);
            -webkit-transform: scale(2);
            opacity: 0;
        }
    }

    .splash-screen {
        background-color: #f3f3f3;
        height: 100%;
    }
  `,
})
export class SursoftLoaderComponent {}
