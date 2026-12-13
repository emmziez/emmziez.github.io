export const portfolioOrigin = 'https://emmziez.github.io'
export const workerOrigin = 'https://emelie-portfolio.emelie-fve03.workers.dev'

// Local previews use the local API or the static offline response.
export function emiEndpoint(origin) {
  return (origin === portfolioOrigin ? workerOrigin : origin) + '/api/emi'
}
