export function getSectionScrollTop(rect: Pick<DOMRect, 'top'>, scrollY: number) {
  return rect.top + scrollY
}

export function scrollToSection(event: React.MouseEvent<HTMLAnchorElement>, targetId: string) {
  const target = document.getElementById(targetId)
  if (!target) return
  event.preventDefault()
  window.history.pushState(null, '', `#${targetId}`)
  window.scrollTo({
    top: getSectionScrollTop(target.getBoundingClientRect(), window.scrollY),
    behavior: 'auto',
  })
}
