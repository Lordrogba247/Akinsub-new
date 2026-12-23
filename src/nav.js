import { createElement } from 'react'

/** Tiny history router: real URLs (/services, /projects, …) without a
 *  routing dependency. vercel.json rewrites deep links to index.html,
 *  so refreshes and shared links work (the old site 404'd on those). */
export function navigate(to) {
  if (window.location.pathname !== to) {
    window.history.pushState({}, '', to)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }
  window.scrollTo({ top: 0, behavior: 'instant' })
}

export function Link({ to, children, onClick, ...rest }) {
  return createElement(
    'a',
    {
      href: to,
      onClick: (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        if (onClick) onClick(e)
        navigate(to)
      },
      ...rest,
    },
    children,
  )
}
