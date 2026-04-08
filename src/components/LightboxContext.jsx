import React, { createContext, useContext, useState, useCallback } from 'react'

const Ctx = createContext()

export function LightboxProvider({ children }) {
  const [state, setState] = useState({ isOpen: false, idx: 0, images: [] })

  const open = useCallback((images, idx) => {
    setState({ isOpen: true, idx, images })
    document.body.style.overflow = 'hidden'
  }, [])

  const close = useCallback(() => {
    setState(s => ({ ...s, isOpen: false, images: [] }))
    document.body.style.overflow = ''
  }, [])

  const next = useCallback(() => setState(s => ({ ...s, idx: (s.idx + 1) % s.images.length })), [])
  const prev = useCallback(() => setState(s => ({ ...s, idx: (s.idx - 1 + s.images.length) % s.images.length })), [])

  return <Ctx.Provider value={{ ...state, open, close, next, prev }}>{children}</Ctx.Provider>
}

export const useLightbox = () => useContext(Ctx)
