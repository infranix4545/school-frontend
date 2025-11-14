import { useEffect, DependencyList } from 'react'

export function useDebounceEffect(
  fn,
  waitTime,
  deps,
  next
) {
  useEffect(() => {
    const t = setTimeout(() => {
      fn.apply(undefined, deps)
    }, waitTime);

    return () => {
      clearTimeout(t)
    }
  }, deps)
}
