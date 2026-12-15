import { useState } from 'react'

const inputClass = 'mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500'
const labelClass = 'block text-sm font-medium text-slate-700'
const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function App() {
  const [amount, setAmount] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('')
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  function calculate(event) {
    event.preventDefault()
    setResult(null)
    const principal = Number(amount)
    const annualRate = Number(rate)
    const tenure = Number(years)

    if (!amount || !Number.isFinite(principal) || principal < 0.01) return setError('Enter a loan amount of at least ₹0.01.')
    if (rate === '' || !Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100) return setError('Enter an annual interest rate from 0% to 100%.')
    if (!years || !Number.isFinite(tenure) || tenure < 1 || tenure > 50) return setError('Enter a tenure from 1 to 50 years.')

    const months = tenure * 12
    const monthlyRate = annualRate / 100 / 12
    const emi = monthlyRate === 0
      ? principal / months
      : principal * monthlyRate * ((1 + monthlyRate) ** months) / (((1 + monthlyRate) ** months) - 1)
    const totalPayment = emi * months

    setError('')
    setResult({ emi, totalInterest: totalPayment - principal })
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900 sm:py-16">
      <section className="mx-auto max-w-xl rounded-lg bg-white p-6 shadow-md sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight">Loan EMI calculator</h1>
        <p className="mt-2 text-sm text-slate-600">Enter your loan details to estimate your monthly payment.</p>

        <form className="mt-6 space-y-4" onSubmit={calculate} noValidate>
          <label className={labelClass}>
            Loan amount (₹)
            <input className={inputClass} type="number" min="0.01" step="any" placeholder="e.g. 2500000" value={amount} onChange={(event) => setAmount(event.target.value)} />
          </label>
          <label className={labelClass}>
            Annual interest rate (%)
            <input className={inputClass} type="number" min="0" max="100" step="any" placeholder="e.g. 8.5" value={rate} onChange={(event) => setRate(event.target.value)} />
          </label>
          <label className={labelClass}>
            Tenure (years)
            <input className={inputClass} type="number" min="1" max="50" step="1" placeholder="e.g. 20" value={years} onChange={(event) => setYears(event.target.value)} />
          </label>
          {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
          <button className="w-full rounded-md bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2" type="submit">
            Calculate EMI
          </button>
        </form>

        {result && (
          <section className="mt-6 rounded-md bg-slate-50 p-4" aria-live="polite">
            <h2 className="text-base font-semibold">Your estimate</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-4"><dt className="text-slate-600">Monthly EMI</dt><dd className="font-semibold">{currency.format(result.emi)}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-slate-600">Total interest</dt><dd className="font-semibold">{currency.format(result.totalInterest)}</dd></div>
            </dl>
          </section>
        )}
      </section>
    </main>
  )
}

export default App
