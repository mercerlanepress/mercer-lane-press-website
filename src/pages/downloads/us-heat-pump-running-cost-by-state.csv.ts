import data from '../../data/cost-reference.json';

export function GET() {
  const rows = data.electricity.map(({state,rate,prior}) => [
    state, prior.toFixed(2), rate.toFixed(2), (prior*40).toFixed(2), (rate*40).toFixed(2),
    ((rate-prior)*40).toFixed(2), (rate*60).toFixed(2), (rate*30).toFixed(2), 'https://www.eia.gov/electricity/Annual/table.php?t=epa_02_10.html'
  ]);
  const heading = 'state_or_dc,cents_per_kwh_2024,cents_per_kwh_2025,usd_12000kwh_heat_cop3_2024,usd_12000kwh_heat_cop3_2025,change_usd,usd_12000kwh_heat_cop2_2025,usd_12000kwh_heat_cop4_2025,source';
  return new Response([heading,...rows.map(row=>row.join(','))].join('\r\n')+'\r\n', {
    headers: {'Content-Type':'text/csv; charset=utf-8'}
  });
}
