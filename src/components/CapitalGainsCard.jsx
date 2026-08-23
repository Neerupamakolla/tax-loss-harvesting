import { formatINR } from '../utils/format.js'

export default function CapitalGainsCard({ variant, data, loading }) {
  const isPost = variant === 'post'
  const label = isPost ? 'After Harvesting' : 'Pre Harvesting'

  if (loading) {
    return (
      <div className={`gain-card ${isPost ? 'post' : 'pre'} loading`}>
        <div className="card-label">
          <span>{label}</span>
        </div>
        <div className="realised skeleton">₹0,00,000</div>
        <div className="realised-caption skeleton" style={{ width: 140 }}>
          Realised capital gains
        </div>
        <div className="gain-rows">
          {['Short-term', 'Long-term'].map((t) => (
            <div className="gain-row" key={t}>
              <span className="term">{t}</span>
              <span className="figure skeleton">₹0,000</span>
              <span className="figure skeleton">₹0,000</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const { stcg, ltcg, netStcg, netLtcg, realised } = data

  return (
    <div className={`gain-card ${isPost ? 'post' : 'pre'}`}>
      <div className="card-label">
        <span>{label}</span>
        {isPost && <span>Live</span>}
      </div>
      <div className={`realised ${realised < 0 ? 'negative' : 'positive'}`}>
        {formatINR(realised)}
      </div>
      <div className="realised-caption">Realised capital gains</div>

      <div className="gain-rows">
        <div className="gain-row">
          <span className="term">Short-term</span>
          <span className="figure profit-val">
            <span className="fig-label">Profits</span>
            {formatINR(stcg.profits)}
          </span>
          <span className="figure loss-val">
            <span className="fig-label">Losses</span>
            {formatINR(stcg.losses)}
          </span>
        </div>
        <div className="gain-row">
          <span className="term">Long-term</span>
          <span className="figure profit-val">
            <span className="fig-label">Profits</span>
            {formatINR(ltcg.profits)}
          </span>
          <span className="figure loss-val">
            <span className="fig-label">Losses</span>
            {formatINR(ltcg.losses)}
          </span>
        </div>
        <div className="gain-row">
          <span className="term">Net</span>
          <span className={`figure ${netStcg < 0 ? 'loss-val' : 'profit-val'}`}>
            <span className="fig-label">ST net</span>
            {formatINR(netStcg)}
          </span>
          <span className={`figure ${netLtcg < 0 ? 'loss-val' : 'profit-val'}`}>
            <span className="fig-label">LT net</span>
            {formatINR(netLtcg)}
          </span>
        </div>
      </div>
    </div>
  )
}
