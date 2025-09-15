(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports) :
  typeof define === 'function' && define.amd ? define(['exports'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global["WebComponentLibrary/ck-webcomponents-library"] = {}));
})(this, (function (exports) { 'use strict';

  const ckWebcomponentsLibraryCSS = `
:host {
  display: block;
  padding: 1rem;
  font-family: Arial, sans-serif;
}

.ck-webcomponents-library {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;
}

.ck-webcomponents-library:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.message {
  font-size: 1.5rem;
  margin: 0;
  color: var(--ck-webcomponents-library-color, #333);
}

.subtitle {
  font-size: 1rem;
  margin: 0.5rem 0 0 0;
  opacity: 0.8;
}
`;
  const ckWebcomponentsLibrarySheet = (() => {
      try {
          const sheet = new CSSStyleSheet();
          sheet.replaceSync(ckWebcomponentsLibraryCSS);
          return sheet;
      }
      catch {
          return null;
      }
  })();

  class CkWebcomponentsLibrary extends HTMLElement {
      constructor() {
          super();
          this.shadow = this.attachShadow({ mode: 'open' });
          const adopted = this.shadow.adoptedStyleSheets;
          if (ckWebcomponentsLibrarySheet && adopted !== undefined) {
              this.shadow.adoptedStyleSheets = [...adopted, ckWebcomponentsLibrarySheet];
          }
      }
      connectedCallback() {
          this.render();
      }
      static get observedAttributes() {
          return ['name', 'color'];
      }
      attributeChangedCallback(name, oldValue, newValue) {
          if (oldValue !== newValue) {
              this.render();
          }
      }
      get name() {
          return this.getAttribute('name') || 'World';
      }
      set name(value) {
          this.setAttribute('name', value);
      }
      get color() {
          return this.getAttribute('color') || '#333';
      }
      set color(value) {
          this.setAttribute('color', value);
      }
      render() {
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
          const msg = this.shadow.querySelector('.message');
          if (msg)
              msg.style.color = this.color;
      }
  }
  if (!customElements.get('ck-webcomponents-library')) {
      customElements.define('ck-webcomponents-library', CkWebcomponentsLibrary);
  }

  exports.CkWebcomponentsLibrary = CkWebcomponentsLibrary;

}));
//# sourceMappingURL=ck-webcomponents-library.js.map
