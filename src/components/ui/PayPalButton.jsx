import { useEffect, useRef, useState } from 'react'
import { paypal } from '../../data/site.js'

// PayPal's own buttons (PayPal, Venmo, card) for one of the Nigeria account's payment links.
// Uses the embed code PayPal gives for "hosted buttons". If PayPal's script can't load,
// a plain link to the same payment page is shown instead, so nobody gets stuck.
let sdkPromise = null
function loadPayPal() {
  if (window.paypal?.HostedButtons) return Promise.resolve(window.paypal)
  if (!sdkPromise) {
    sdkPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = `https://www.paypal.com/sdk/js?client-id=${paypal.clientId}&components=hosted-buttons&enable-funding=venmo&currency=USD`
      script.async = true
      script.onload = () => (window.paypal?.HostedButtons ? resolve(window.paypal) : reject(new Error('PayPal not ready')))
      script.onerror = () => { sdkPromise = null; reject(new Error('PayPal script failed to load')) }
      document.head.appendChild(script)
    })
  }
  return sdkPromise
}

export default function PayPalButton({ buttonId, loadingText, fallbackText }) {
  const box = useRef(null)
  const [state, setState] = useState('loading') // loading | ready | failed

  useEffect(() => {
    let cancelled = false
    const target = box.current
    loadPayPal()
      .then((pp) => pp.HostedButtons({ hostedButtonId: buttonId }).render(target))
      .then(() => !cancelled && setState('ready'))
      .catch(() => !cancelled && setState('failed'))
    return () => {
      cancelled = true
      if (target) target.innerHTML = ''
    }
  }, [buttonId])

  return (
    <div className="paypal-button">
      <div ref={box} />
      {state === 'loading' && <p className="paypal-button__loading">{loadingText}</p>}
      <a
        className={state === 'failed' ? 'paypal-button__fallback is-main' : 'paypal-button__fallback'}
        href={paypal.paymentLink(buttonId)}
      >
        {fallbackText}
      </a>
    </div>
  )
}
