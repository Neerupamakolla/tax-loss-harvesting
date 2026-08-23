import { useEffect, useMemo, useState } from 'react'
import { fetchHoldings, fetchCapitalGains } from './mockApi.js'
import CapitalGainsCard from './components/CapitalGainsCard.jsx'
import HoldingsTable from './components/HoldingsTable.jsx'
import { formatINR } from './utils/format.js'

function deriveGains(base) {
  const netStcg = base.stcg.profits - base.stcg.losses
  const netLtcg = base.ltcg.profits - base.ltcg.losses
  return {
    ...base,
    netStcg,
    netLtcg,
    realised: netStcg + netLtcg,
  }
}

export default function App() {
  const [status, setStatus] = useState('loading') // loading | error | ready
  const [holdings, setHoldings] = useState([])
  const [baseGains, setBaseGains] = useState(null)
  const [selected, setSelected] = useState(new Set())

  function load() {
    setStatus('loading')
    Promise.all([fetchHoldings(), fetchCapitalGains()])
      .then(([h, g]) => {
        setHoldings(h)
        setBaseGains(g)
        setSelected(new Set())
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }

  useEffect(load, [])

  const preHarvest = useMemo(() => (baseGains ? deriveGains(baseGains) : null), [baseGains])

  const postHarvest = useMemo(() => {
    if (!baseGains) return null
    const adjusted = {
      stcg: { ...baseGains.stcg },
      ltcg: { ...baseGains.ltcg },
    }
    holdings.forEach((h) => {
      if (!selected.has(h.coin)) return
      if (h.stcg.gain > 0) adjusted.stcg.profits += h.stcg.gain
      else adjusted.stcg.losses += Math.abs(h.stcg.gain)
      if (h.ltcg.gain > 0) adjusted.ltcg.profits += h.ltcg.gain
      else adjusted.ltcg.losses += Math.abs(h.ltcg.gain)
    })
    return deriveGains(adjusted)
  }, [baseGains, holdings, selected])

  const savings =
    preHarvest && postHarvest ? preHarvest.realised - postHarvest.realised : 0
  const showSavings = savings > 0

  function toggleRow(coin) {
    setSelected((prev) => {
      const next = new Set(prev)
      next.has(coin) ? next.delete(coin) : next.add(coin)
      return next
    })
  }

  function toggleAll(checked) {
    setSelected(checked ? new Set(holdings.map((h) => h.coin)) : new Set())
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <div className="mark">KoinX · Portfolio Tools</div>
          <h1>Tax Loss Harvesting</h1>
        </div>
        <div className="ticker">
          FY 2025–26
          <br />
          <span>{holdings.length || '—'} assets tracked</span>
        </div>
      </header>

      {status === 'ready' && showSavings && (
        <div className="savings-banner">
          <span className="stamp">Harvest gain</span>
          <span className="msg">
            You're going to save <b>{formatINR(savings)}</b> in realised capital gains
          </span>
        </div>
      )}

      {status === 'error' && (
        <div className="state-panel">
          <div className="state-title">Something went wrong</div>
          <div>We couldn't load your portfolio data.</div>
          <button onClick={load}>Retry</button>
        </div>
      )}

      {status !== 'error' && (
        <>
          <div className="cards-row">
            <CapitalGainsCard variant="pre" data={preHarvest} loading={status === 'loading'} />
            <CapitalGainsCard variant="post" data={postHarvest} loading={status === 'loading'} />
          </div>

          {status === 'loading' ? (
            <div className="holdings-panel">
              <div className="state-panel">
                <div className="state-title">Loading holdings…</div>
              </div>
            </div>
          ) : (
            <HoldingsTable
              holdings={holdings}
              selected={selected}
              onToggleRow={toggleRow}
              onToggleAll={toggleAll}
            />
          )}
        </>
      )}

      <footer className="app-footer">Mock data · for assignment demo purposes only</footer>
    </div>
  )
}
