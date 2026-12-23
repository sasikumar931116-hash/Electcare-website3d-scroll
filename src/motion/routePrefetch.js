const prefetched = new Set()

const LOADERS = {
  '/': () => import('../pages/Home.jsx'),
  '/about': () => import('../pages/About.jsx'),
  '/services': () => import('../pages/Services.jsx'),
  '/industries': () => import('../pages/Industries.jsx'),
  '/sugarindustry': () => import('../pages/SugarIndustry.jsx'),
  '/contact': () => import('../pages/Contact.jsx'),
}

export function prefetchRoute(path) {
  if (prefetched.has(path)) return
  const load = LOADERS[path]
  if (!load) return
  prefetched.add(path)
  load().catch(() => {
    prefetched.delete(path)
  })
}
