import { formatINR, formatQty } from '../utils/format.js'

export default function HoldingsTable({ holdings, selected, onToggleRow, onToggleAll }) {
  const allSelected = holdings.length > 0 && selected.size === holdings.length
  const someSelected = selected.size > 0 && !allSelected

  return (
    <div className="holdings-panel">
      <div className="holdings-panel-head">
        <h2>Holdings</h2>
        <span className="count">
          {selected.size} of {holdings.length} selected
        </span>
      </div>
      <div className="table-scroll">
        <table className="holdings">
          <thead>
            <tr>
              <th>
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(el) => el && (el.indeterminate = someSelected)}
                  onChange={(e) => onToggleAll(e.target.checked)}
                  aria-label="Select all holdings"
                />
                &nbsp;&nbsp;Asset
              </th>
              <th>Holdings</th>
              <th>Avg Buy Price</th>
              <th>Current Price</th>
              <th>Short-Term Gain</th>
              <th>Long-Term Gain</th>
              <th>Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map((h) => {
              const isSelected = selected.has(h.coin)
              return (
                <tr key={h.coin} className={isSelected ? 'selected' : ''}>
                  <td>
                    <div className="asset-cell">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onToggleRow(h.coin)}
                        aria-label={`Select ${h.coinName}`}
                      />
                      <span className="asset-logo">{h.logo}</span>
                      <span className="asset-name">
                        <span className="sym">{h.coin}</span>
                        <span className="full">{h.coinName}</span>
                      </span>
                    </div>
                  </td>
                  <td>{formatQty(h.totalHoldings)}</td>
                  <td>{formatINR(h.averageBuyPrice)}</td>
                  <td>{formatINR(h.currentPrice)}</td>
                  <td className={`gain ${h.stcg.gain >= 0 ? 'positive' : 'negative'}`}>
                    {formatINR(h.stcg.gain)}
                    <span className="cell-sub">{formatQty(h.stcg.balance)} qty</span>
                  </td>
                  <td className={`gain ${h.ltcg.gain >= 0 ? 'positive' : 'negative'}`}>
                    {formatINR(h.ltcg.gain)}
                    <span className="cell-sub">{formatQty(h.ltcg.balance)} qty</span>
                  </td>
                  <td className="sell-amount">
                    {isSelected ? formatQty(h.totalHoldings) : '—'}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
