import { X } from "lucide-react"
import { masterclass } from "./content"

export function track(eventName, attribution, extra = {}) {
  window.dispatchEvent(new CustomEvent("masterclass:activity", {
    detail: { event: eventName, ...attribution, ...extra },
  }))
}

export default function BookingNotice({ dialog }) {
  return (
    <dialog ref={dialog} className="checkout" aria-labelledby="checkout-title">
      <button type="button" className="close" aria-label="Close booking notice" onClick={() => dialog.current.close()}>
        <X size={22} aria-hidden="true" />
      </button>
      <h2 id="checkout-title">Booking opens soon</h2>
      <p>Check back to reserve your seat for {masterclass.name} with {masterclass.coach}.</p>
    </dialog>
  )
}
