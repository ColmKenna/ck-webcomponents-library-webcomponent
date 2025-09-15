import { ckWebcomponentsLibrarySheet, ckWebcomponentsLibraryCSS } from './ck-webcomponents-library.styles';

export class CkWebcomponentsLibrary extends HTMLElement {
  private shadow: ShadowRoot;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });

    const adopted = (
      this.shadow as unknown as ShadowRoot & {
        adoptedStyleSheets?: CSSStyleSheet[];
      }
    ).adoptedStyleSheets;
    if (ckWebcomponentsLibrarySheet && adopted !== undefined) {
      (
        this.shadow as unknown as ShadowRoot & {
          adoptedStyleSheets: CSSStyleSheet[];
        }
      ).adoptedStyleSheets = [...adopted, ckWebcomponentsLibrarySheet];
    }
  }

  connectedCallback() {
    this.render();
  }

  static get observedAttributes() {
    return ['name', 'color'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  get name() {
    return this.getAttribute('name') || 'World';
  }

  set name(value: string) {
    this.setAttribute('name', value);
  }

  get color() {
    return this.getAttribute('color') || '#333';
  }

  set color(value: string) {
    this.setAttribute('color', value);
  }

  private render() {
    if (!ckWebcomponentsLibrarySheet) {
      if (!this.shadow.querySelector('style[data-ck-webcomponents-library-fallback]')) {
        const style = document.createElement('style');
        style.setAttribute('data-ck-webcomponents-library-fallback', '');
        style.textContent = ckWebcomponentsLibraryCSS;
        this.shadow.appendChild(style);
      }
    }

    this.style.setProperty('--ck-webcomponents-library-color', this.color);

    this.shadow.innerHTML = `
      <div class="ck-webcomponents-library">
        <h1 class="message">Hello, ${this.name}!</h1>
        <p class="subtitle">Welcome to the CK Web Components Library</p>
      </div>
    `;

    const msg = this.shadow.querySelector('.message') as HTMLElement | null;
    if (msg) msg.style.color = this.color;
  }
}

if (!customElements.get('ck-webcomponents-library')) {
  customElements.define('ck-webcomponents-library', CkWebcomponentsLibrary);
}
