export function tagBlock(element, name) {
  if (!(element instanceof Element)) {
    throw new Error('tagBlock: first argument must be a DOM Element');
  }
  if (!name || typeof name !== 'string') {
    throw new Error('tagBlock: name must be a non-empty string');
  }
  element.setAttribute('data-block-name', name);
}

export function tagSlot(element, name, options) {
  if (!(element instanceof Element)) {
    throw new Error('tagSlot: first argument must be a DOM Element');
  }
  if (!name || typeof name !== 'string') {
    throw new Error('tagSlot: name must be a non-empty string');
  }
  const attr = options?.useKey ? 'data-slot-key' : 'data-slot';
  element.setAttribute(attr, name);
}
