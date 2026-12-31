const VALID_SOURCES = ['commerce', 'catalog', 'search'];

export const SOURCES =  ({
  COMMERCE: 'commerce',
  CATALOG: 'catalog',
  SEARCH: 'search',
});

export function tagMeshSource(element, sourceId) {
  if (!(element instanceof Element)) {
    throw new Error('tagMeshSource: first argument must be a DOM Element');
  }
  if (!VALID_SOURCES.includes(sourceId)) {
    throw new Error(`tagMeshSource: invalid source "${sourceId}". Must be one of: ${VALID_SOURCES.join(', ')}`);
  }
  element.setAttribute('data-inspector-source', sourceId);
}

export function tagMeshSources(selectorOrElements, sourceId) {
  if (!VALID_SOURCES.includes(sourceId)) {
    throw new Error(`tagMeshSources: invalid source "${sourceId}". Must be one of: ${VALID_SOURCES.join(', ')}`);
  }

  const elements = typeof selectorOrElements === 'string'
    ? document.querySelectorAll(selectorOrElements)
    : selectorOrElements;

  for (const el of elements) {
    if (el instanceof Element) {
      el.setAttribute('data-inspector-source', sourceId);
    }
  }
}
