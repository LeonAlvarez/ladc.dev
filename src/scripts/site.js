const AOS_OFFSET = 120;
const AOS_DURATION = 400;
const AOS_EASING = 'ease';

function initAos() {
  const elements = Array.from(document.querySelectorAll('[data-aos]'));

  document.body.setAttribute('data-aos-easing', AOS_EASING);
  document.body.setAttribute('data-aos-duration', String(AOS_DURATION));
  document.body.setAttribute('data-aos-delay', '0');

  elements.forEach((element) => {
    element.classList.add('aos-init');
  });

  const reveal = () => {
    const viewportHeight =
      window.innerHeight || document.documentElement.clientHeight;

    elements.forEach((element) => {
      if (element.classList.contains('aos-animate')) return;

      const rect = element.getBoundingClientRect();
      if (rect.top < viewportHeight - AOS_OFFSET && rect.bottom > 0) {
        element.classList.add('aos-animate');
      }
    });
  };

  let ticking = false;
  const requestReveal = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      ticking = false;
      reveal();
    });
  };

  window.addEventListener('scroll', requestReveal, { passive: true });
  window.addEventListener('resize', requestReveal);
  window.addEventListener('load', reveal);
  reveal();
  window.requestAnimationFrame(reveal);
}

function initTabs() {
  const tablists = Array.from(document.querySelectorAll('[role="tablist"]'));

  tablists.forEach((tablist) => {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    let root = tablist.parentElement;
    while (root && !root.querySelector('[role="tabpanel"]')) {
      root = root.parentElement;
    }
    if (!root) return;

    const scope = root.contains(tablist) ? root : document;
    const panels = Array.from(scope.querySelectorAll('[role="tabpanel"]'));

    const activate = (index) => {
      tabs.forEach((tab, tabIndex) => {
        const selected = tabIndex === index;
        tab.setAttribute('aria-selected', String(selected));
        tab.setAttribute('tabindex', selected ? '0' : '-1');

        const icon = tab.querySelector('svg');
        tab.classList.toggle('bg-gray-800', selected);
        tab.classList.toggle('text-gray-200', selected);
        tab.classList.toggle('text-gray-700', !selected);
        if (icon) {
          icon.classList.toggle('text-gray-400', selected);
          icon.classList.toggle('text-gray-500', !selected);
        }
      });

      panels.forEach((panel, panelIndex) => {
        const selected = panelIndex === index;
        panel.toggleAttribute('hidden', !selected);
        panel.style.display = selected ? '' : 'none';
        panel.setAttribute('tabindex', selected ? '0' : '-1');
      });
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(index));
      tab.addEventListener('keydown', (event) => {
        let nextIndex = null;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft')
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = tabs.length - 1;
        if (nextIndex === null) return;
        event.preventDefault();
        activate(nextIndex);
        tabs[nextIndex].focus();
      });
    });

    const initialIndex = Math.max(
      0,
      tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true')
    );
    activate(initialIndex);
  });
}

function init() {
  initAos();
  initTabs();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
