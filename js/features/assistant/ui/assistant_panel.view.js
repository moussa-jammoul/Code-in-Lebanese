const ASSISTANT_ICON = `
<svg viewBox="0 0 64 64" aria-hidden="true">
  <defs>
    <linearGradient id="assistant-gradient" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#3d9bff"/>
      <stop offset="1" stop-color="#b07cff"/>
    </linearGradient>
  </defs>
  <g fill="none" stroke="url(#assistant-gradient)" stroke-width="3" stroke-linecap="round">
    <path d="M51 20A23 23 0 1 0 55 32"/>
    <path d="M24 25l-7 7 7 7M40 25l7 7-7 7M35 22l-6 20"/>
  </g>
  <circle cx="54" cy="25" r="4" fill="url(#assistant-gradient)"/>
</svg>`;

const SEND_ICON = `
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"
     stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/>
</svg>`;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

export function mountChatBody(container) {
  const empty = el('div', 'assistant__empty');
  const icon = el('div', 'assistant__icon');
  icon.innerHTML = ASSISTANT_ICON;

  empty.append(
    icon,
    el('h3', 'assistant__greeting', 'Assist'),
    el('p', 'assistant__subtitle', 'write help for help')
  );

  const messages = el('div', 'assistant__messages');
  messages.setAttribute('aria-live', 'polite');

  container.replaceChildren(empty, messages);
  return { empty, messages };
}

export function mountChatTextarea(container, { onSend } = {}) {
  const composer = el('div', 'assistant__composer');
  const input = el('textarea', 'assistant__input');
  input.rows = 2;
  input.placeholder = 'Type a command, e.g. /help';
  input.setAttribute('aria-label', 'Message the assistant');

  const toolbar = el('div', 'assistant__toolbar');

  const send = el('button', 'assistant__send');
  send.type = 'button';
  send.disabled = true;
  send.setAttribute('aria-label', 'Send message');
  send.innerHTML = SEND_ICON;

  const update = () => {
    send.disabled = !input.value.trim();
  };

  const submit = () => {
    const text = input.value.trim();
    if (!text || !onSend) return;
    onSend(text);//SEND
    input.value = '';
    update();
  };

  input.addEventListener('input', update);
  input.addEventListener('keydown', event => {
   
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      submit();
    }
  });
  send.addEventListener('click', submit);

  toolbar.append(send);
  composer.append(input, toolbar);
  container.replaceChildren(composer);

  return { input, send };
}

export function mountAssistantPanel(panel, options) {
  const title = el('h2', 'assistant__title', 'Assistant');
  panel.prepend(title);

  return {
    ...mountChatBody(panel.querySelector('.assistant__box')),
    ...mountChatTextarea(panel.querySelector('.assistant__textarea'), options),
  };
}
