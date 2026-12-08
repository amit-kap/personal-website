import { lazy, Suspense, useRef, useState } from 'react'
import { Loader2, Maximize2, X } from 'lucide-react'
import { getWorkBySlug } from '@/lib/content'
import { useHydrated } from '@/lib/useHydrated'

// The live Shift app loads on demand; a loader in a frame of the same shape stands in until it does, then the app fades in.
const ShiftApp = lazy(() => import('@/shift-ui/prototypes/ShiftAppPrototype'))

/* The real Shift product, live: click the sidebar to move between Home, Inventory and Assessments. Enlarge opens it
   over the page; both views share the current screen, which the parent owns. */
export default function LiveShift({
  screen,
  onScreen,
  label,
}: {
  screen: string
  onScreen: (s: string) => void
  label?: string
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [large, setLarge] = useState(false)
  const hero = getWorkBySlug('shift')?.heroImage
  // The prerendered page shows the loader; the app itself only loads in the browser.
  const hydrated = useHydrated()
  const loading = (
    <div className="h01-app-loading" role="status" aria-label="Loading the Shift product">
      <Loader2 size={24} strokeWidth={1.5} aria-hidden />
    </div>
  )

  const enlarge = (
    <button
      type="button"
      className="h01-enlarge"
      onClick={() => {
        setLarge(true)
        dialog.current?.showModal()
      }}
    >
      <Maximize2 size={16} strokeWidth={1.5} aria-hidden /> Enlarge
    </button>
  )

  return (
    <>
      {/* With a label, it sits on the left of the Enlarge button in one row. */}
      {label ? (
        <div className="h01-live-head">
          <p className="h01-label">{label}</p>
          {enlarge}
        </div>
      ) : (
        enlarge
      )}
      <div className="h01-app" role="group" aria-label="Shift product, interactive">
        {hydrated ? (
          <Suspense fallback={loading}>
            {large ? (
              hero && <img src={hero.src} width={hero.width} height={hero.height} alt="" />
            ) : (
              <ShiftApp screen={screen} onScreen={onScreen} />
            )}
          </Suspense>
        ) : (
          loading
        )}
      </div>
      <dialog
        ref={dialog}
        className="h01-lightbox"
        aria-label="Shift product, enlarged"
        onClose={() => setLarge(false)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <button type="button" className="h01-lightbox-close" aria-label="Close" onClick={() => dialog.current?.close()}>
          <X size={20} strokeWidth={1.5} aria-hidden />
        </button>
        {large && (
          <div className="h01-app h01-app-large">
            <Suspense fallback={null}>
              <ShiftApp screen={screen} onScreen={onScreen} fill />
            </Suspense>
          </div>
        )}
      </dialog>
    </>
  )
}
