import data from '../../data/cost-reference.json';

export function GET() {
  const rows = data.wages.map(({role,median,mean}) => [
    role, median.toFixed(2), mean.toFixed(2), (median*8).toFixed(2),
    (median*40).toFixed(2), (median*40*1.25).toFixed(2), 'https://www.bls.gov/iag/tgs/iag236.htm'
  ]);
  const heading = 'naics236_us_2025_occupation,median_usd_hour,mean_usd_hour,median_8h_usd,median_40h_usd,example_40h_plus_25pct_usd,source';
  return new Response([heading,...rows.map(row=>row.join(','))].join('\r\n')+'\r\n', {
    headers: {'Content-Type':'text/csv; charset=utf-8'}
  });
}
