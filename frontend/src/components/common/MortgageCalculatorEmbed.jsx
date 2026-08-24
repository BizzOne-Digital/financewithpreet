import { useEffect, useRef } from 'react'

const SCRIPT_SRC = 'https://tools.bendigi.com/assets/calculators.js'

export default function MortgageCalculatorEmbed() {
  const ref = useRef(null)

  useEffect(() => {
    if (ref.current) {
      ref.current.setAttribute('apikey', '574d4077433366a5:I4MuvJ4Qn7MzaDseWOPwRD7C20SC9lqJ')
      ref.current.setAttribute('terms', 'https://canadianmortgageapp.com/terms')
      ref.current.setAttribute('navPositionTop', '0px')
      ref.current.setAttribute('navPositionTopMobile', '0px')
      ref.current.setAttribute('tools', 'all')
    }
    if (!document.querySelector(`script[src="${SCRIPT_SRC}"]`)) {
      const script = document.createElement('script')
      script.src = SCRIPT_SRC
      script.async = true
      document.body.appendChild(script)
    }
  }, [])

  return <div ref={ref} className="bendigi-calculators" />
}
