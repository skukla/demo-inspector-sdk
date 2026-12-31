export function detectSource(queryName, data) {
  if (!data || typeof data !== 'object') {
    return 'commerce';
  }

  if (
    data.Citisignal_productDetail ||
    data.Citisignal_productCards ||
    data.Citisignal_productPageData ||
    data.products ||
    queryName === 'GetProductDetail' ||
    queryName === 'GetProductPageData' ||
    queryName.includes('ProductCards')
  ) {
    return 'catalog';
  }

  if (
    data.Citisignal_productFacets ||
    data.facets ||
    queryName.includes('Facet') ||
    queryName.includes('Search') ||
    queryName.includes('Filter')
  ) {
    return 'search';
  }

  if (
    data.categories ||
    data.storeConfig ||
    data.navigation ||
    data.breadcrumbs ||
    queryName.includes('Navigation') ||
    queryName.includes('Breadcrumb')
  ) {
    return 'commerce';
  }

  return 'commerce';
}

export function trackQuery(entry) {
  if (typeof window !== 'undefined' && typeof window.__demoInspectorTrackQuery === 'function') {
    window.__demoInspectorTrackQuery({
      id: entry.id || `${entry.name}-${Date.now()}`,
      name: entry.name,
      source: entry.source,
      timestamp: entry.timestamp || Date.now(),
      responseTime: entry.responseTime,
    });
  }
}

export function trackData(entry) {
  if (typeof window !== 'undefined' && typeof window.__demoInspectorStoreData === 'function') {
    window.__demoInspectorStoreData({
      queryName: entry.queryName,
      source: entry.source,
      data: entry.data,
      timestamp: entry.timestamp || Date.now(),
    });
  }
}

export function wrapFetcher(baseFetcher) {
  return async (query, variables, options) => {
    const nameMatch = query.match(/query\s+(\w+)/);
    const queryName = nameMatch ? nameMatch[1] : 'Anonymous';

    const start = performance.now();
    const result = await baseFetcher(query, variables, options);
    const responseTime = Math.round(performance.now() - start);

    if (!options?.skipTracking) {
      const source = options?.source || detectSource(queryName, result);
      const timestamp = Date.now();

      trackQuery({
        id: `${queryName}-${timestamp}`,
        name: queryName,
        source,
        responseTime,
        timestamp,
      });

      trackData({
        queryName,
        source,
        data: result,
        timestamp,
      });
    }

    return result;
  };
}
