// Mock API layer — simulates network latency with Promises so the UI
// exercises real loading/error states instead of reading static data.

const HOLDINGS = [
  {
    coin: 'BTC',
    coinName: 'Bitcoin',
    logo: '₿',
    totalHoldings: 0.42,
    averageBuyPrice: 5210000,
    currentPrice: 5765000,
    stcg: { gain: 8200, balance: 0.06 },
    ltcg: { gain: 145600, balance: 0.36 },
  },
  {
    coin: 'ETH',
    coinName: 'Ethereum',
    logo: 'Ξ',
    totalHoldings: 3.1,
    averageBuyPrice: 198000,
    currentPrice: 176500,
    stcg: { gain: 500, balance: 0.9 },
    ltcg: { gain: -1000, balance: 2.2 },
  },
  {
    coin: 'SOL',
    coinName: 'Solana',
    logo: '◎',
    totalHoldings: 40,
    averageBuyPrice: 9800,
    currentPrice: 8100,
    stcg: { gain: -12400, balance: 25 },
    ltcg: { gain: -5600, balance: 15 },
  },
  {
    coin: 'MATIC',
    coinName: 'Polygon',
    logo: '⬡',
    totalHoldings: 1200,
    averageBuyPrice: 62,
    currentPrice: 54,
    stcg: { gain: -3800, balance: 500 },
    ltcg: { gain: 2100, balance: 700 },
  },
  {
    coin: 'ADA',
    coinName: 'Cardano',
    logo: '₳',
    totalHoldings: 3000,
    averageBuyPrice: 28,
    currentPrice: 31,
    stcg: { gain: 4200, balance: 1500 },
    ltcg: { gain: 6800, balance: 1500 },
  },
  {
    coin: 'DOT',
    coinName: 'Polkadot',
    logo: '●',
    totalHoldings: 250,
    averageBuyPrice: 480,
    currentPrice: 410,
    stcg: { gain: -6100, balance: 250 },
    ltcg: { gain: -2900, balance: 0 },
  },
]

const CAPITAL_GAINS = {
  stcg: { profits: 12900, losses: 22300 },
  ltcg: { profits: 154500, losses: 9500 },
}

const LATENCY = 550

// Simulate an occasional flaky response so the error state is reachable
// without waiting on a real backend. Force-resolve with ?safe=1 in the URL.
const shouldFail = () =>
  !window.location.search.includes('safe=1') && Math.random() < 0.04

export function fetchHoldings() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail()) {
        reject(new Error('Could not load holdings. Check your connection and retry.'))
        return
      }
      resolve(structuredClone(HOLDINGS))
    }, LATENCY)
  })
}

export function fetchCapitalGains() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail()) {
        reject(new Error('Could not load capital gains. Check your connection and retry.'))
        return
      }
      resolve(structuredClone(CAPITAL_GAINS))
    }, LATENCY + 150)
  })
}
