export function getSectionScrollTop(rect: Pick<DOMRect, 'top'>, scrollY: number, headerHeight = 0) {
  return rect.top + scrollY - headerHeight
}

export function scrollToSection(event: React.MouseEvent<HTMLAnchorElement>, targetId: string) {
  const target = document.getElementById(targetId)
  if (!target) return
  event.preventDefault()
  const headerHeight = document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0
  window.history.pushState(null, '', `#${targetId}`)
  window.scrollTo({
    top: getSectionScrollTop(target.getBoundingClientRect(), window.scrollY, headerHeight),
    behavior: 'auto',
  })
}
