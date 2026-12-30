import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { contentFor } from './guardrails.content.ts';
import { homePageStyles } from './guardrails.styles.ts';
import '../../components/language-switch.ts';
import '../../components/feature-card.ts';

@customElement('guardrails-page')
export class HomePage extends LitElement {
  static override styles = homePageStyles;

  override render() {
    const content = contentFor(this.ownerDocument.documentElement.lang);

    return html`
      <main>
        <language-switch></language-switch>
        <h1>${content.title}</h1>
        <p class="tagline">${content.tagline}</p>
        <a
          class="cta"
          href="https://github.com/isle-gardener/lit-agent-guardrails/generate"
          rel="noopener noreferrer"
          >${content.cta}</a
        >
        <div class="grid">
          ${Object.values(content.cards).map(
            (card) => html`<feature-card
              heading=${card.title}
              description=${card.description}
            ></feature-card>`,
          )}
        </div>
      </main>
    `;
  }
}