class Drawer extends HTMLElement {
  constructor() {
    super();

    this.addEventListener('keyup', (evt) => evt.code === 'Escape' && this.close());
    this.querySelector('#Drawer-Overlay').addEventListener('click', this.close.bind(this));
    this.setHeaderIconAccessibility();
  }

  setHeaderIconAccessibility() {
    const Link = document.querySelector('#-icon-bubble');
    if (!Link) return;

    Link.setAttribute('role', 'button');
    Link.setAttribute('aria-haspopup', 'dialog');
    Link.addEventListener('click', (event) => {
      event.preventDefault();
      this.open(Link);
    });
    Link.addEventListener('keydown', (event) => {
      if (event.code.toUpperCase() === 'SPACE') {
        event.preventDefault();
        this.open(Link);
      }
    });
  }

  open(triggeredBy) {
    if (triggeredBy) this.setActiveElement(triggeredBy);
    const DrawerNote = this.querySelector('[id^="Details-"] summary');
    if (DrawerNote && !DrawerNote.hasAttribute('role')) this.setSummaryAccessibility(DrawerNote);
    // here the animation doesn't seem to always get triggered. A timeout seem to help
    setTimeout(() => {
      this.classList.add('animate', 'active');
    });

    this.addEventListener(
      'transitionend',
      () => {
        const containerToTrapFocusOn = this.classList.contains('is-empty')
          ? this.querySelector('.drawer__inner-empty')
          : document.getElementById('Drawer');
        const focusElement = this.querySelector('.drawer__inner') || this.querySelector('.drawer__close');
        trapFocus(containerToTrapFocusOn, focusElement);
      },
      { once: true }
    );

    document.body.classList.add('overflow-hidden');
  }

  close() {
    this.classList.remove('active');
    removeTrapFocus(this.activeElement);
    document.body.classList.remove('overflow-hidden');
  }

  setSummaryAccessibility(DrawerNote) {
    DrawerNote.setAttribute('role', 'button');
    DrawerNote.setAttribute('aria-expanded', 'false');

    if (DrawerNote.nextElementSibling.getAttribute('id')) {
      DrawerNote.setAttribute('aria-controls', DrawerNote.nextElementSibling.id);
    }

    DrawerNote.addEventListener('click', (event) => {
      event.currentTarget.setAttribute('aria-expanded', !event.currentTarget.closest('details').hasAttribute('open'));
    });

    DrawerNote.parentElement.addEventListener('keyup', onKeyUpEscape);
  }

  renderContents(parsedState) {
    this.querySelector('.drawer__inner').classList.contains('is-empty') &&
      this.querySelector('.drawer__inner').classList.remove('is-empty');
    this.productId = parsedState.id;
    this.getSectionsToRender().forEach((section) => {
      const sectionElement = section.selector
        ? document.querySelector(section.selector)
        : document.getElementById(section.id);

      if (!sectionElement) return;
      sectionElement.innerHTML = this.getSectionInnerHTML(parsedState.sections[section.id], section.selector);
    });

    setTimeout(() => {
      this.querySelector('#Drawer-Overlay').addEventListener('click', this.close.bind(this));
      this.open();
    });
  }

  getSectionInnerHTML(html, selector = '.shopify-section') {
    return new DOMParser().parseFromString(html, 'text/html').querySelector(selector).innerHTML;
  }

  getSectionsToRender() {
    return [
      {
        id: '-drawer',
        selector: '#Drawer',
      },
      {
        id: '-icon-bubble',
      },
    ];
  }

  getSectionDOM(html, selector = '.shopify-section') {
    return new DOMParser().parseFromString(html, 'text/html').querySelector(selector);
  }

  setActiveElement(element) {
    this.activeElement = element;
  }
}

customElements.define('-drawer', Drawer);

class DrawerItems extends Items {
  getSectionsToRender() {
    return [
      {
        id: 'Drawer',
        section: '-drawer',
        selector: '.drawer__inner',
      },
      {
        id: '-icon-bubble',
        section: '-icon-bubble',
        selector: '.shopify-section',
      },
    ];
  }
}

customElements.define('-drawer-items', DrawerItems);
