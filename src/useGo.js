import { useNavigate, useLocation } from 'react-router-dom'

// go('book') / go('portal') open pages; any other id scrolls to that section on the home page.
export const PAGES = ['book', 'portal']
export function useGo() {
  const nav = useNavigate(), loc = useLocation()
  return (id, state) => {
    if (PAGES.includes(id)) { nav('/' + id, { state }); return }
    const scroll = () => {
      if (id === 'home') return window.scrollTo({ top: 0, behavior: 'smooth' })
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    if (loc.pathname !== '/') { nav('/', { state: { scrollTo: id } }) } else scroll()
  }
}
