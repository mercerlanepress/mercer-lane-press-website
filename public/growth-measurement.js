// Consent-gated funnel counts. Never read form fields, link text or arbitrary URL parameters.
(() => {
  const routes = {
    '/tools/5g-disconnection-evidence-builder/': ['5g-home-internet', 'tool', 'dropout_log'],
    '/tools/housekeeping-workload-balancer/': ['hotel-housekeeping-supervision', 'tool', 'room_board'],
    '/tools/heat-pump-bill-increase-analyser/': ['heat_pump', 'tool', 'heat_bill'],
    '/tools/us-heat-pump-running-cost-by-state/': ['heat_pump', 'tool', 'us_heat_rates'],
    '/tools/construction-labor-cost-reference/': ['construction', 'tool', 'us_labor_costs'],
    '/5g-home-internet/': ['5g-home-internet', 'guide', '5g_hub'],
    '/underfloor-heating-owners/': ['underfloor-heating-owners', 'guide', 'underfloor_hub'],
    '/heat-pump-owners/': ['heat_pump', 'guide', 'heat_pump_hub'],
    '/tools/contractor-markup-margin-calculator/': ['construction', 'tool', 'markup_margin'],
    '/tools/construction-job-profit-calculator/': ['construction', 'tool', 'job_profit'],
    '/tools/fleet-maintenance-due-calculator/': ['fleet', 'tool', 'fleet_due'],
    '/tools/heat-pump-running-cost-calculator/': ['heat_pump', 'tool', 'heat_cost'],
    '/tools/pto-accrual-calculator/': ['hr', 'tool', 'pto_accrual'],
    '/tools/family-admin-reset-planner/': ['family', 'tool', 'family_reset'],
    '/free-tools/performance-review-template-excel/': ['hr', 'tool', 'review_template'],
    '/books/the-new-heat-pump-owners-operating-manual/': ['heat_pump', 'book', 'heat_pump_manual'],
    '/tools/construction-estimating-system-pro/': ['construction', 'product', 'toolkit_pro'],
    '/tools/small-fleet-maintenance-system/': ['fleet', 'product', 'fleet_system'],
    '/tools/landscape-estimating-job-costing-system/': ['landscape', 'product', 'landscape_system'],
    '/tools/landscape-bid-readiness-checklist/': ['landscape', 'tool', 'bid_checklist'],
    '/tools/hr-manager-toolkit/': ['hr', 'product', 'hr_ai_toolkit'],
    '/tools/family-admin-operating-system/': ['family', 'product', 'family_admin'],
    '/construction-estimating/construction-markup-vs-margin/': ['construction', 'guide', 'markup_guide'],
    '/small-fleet-maintenance/fleet-maintenance-schedule-spreadsheet/': ['fleet', 'guide', 'fleet_schedule_guide']
  };
  // Share one classifier between entry and destination events. The fallback
  // covers every book page and published guide without duplicating a large
  // route list. Exclude non-guide directories through an explicit allowlist.
  const guideRoots = new Set([
    '5g-home-internet', 'ai-scam-defence', 'aquarium-troubleshooting',
    'beginner-telescope-observing', 'bookkeeper-ai', 'construction-estimating',
    'cooperative-care', 'deep-sky-astrophotography', 'dog-enrichment',
    'epa-608-universal-exam', 'executive-assistant-ai', 'family-admin',
    'first-year-homeowner', 'genealogy-brick-walls', 'ham-radio-technician-exam',
    'heat-pump-owners', 'home-assistant-matter-thread', 'home-inspection-reporting',
    'hotel-housekeeping-supervision', 'hr-ai', 'landscape-contractor-estimating',
    'local-ai', 'local-business-ai', 'maintenance-planning',
    'manufacturing-supervision', 'over-aroused-dog', 'pickleball-doubles',
    'pool-troubleshooting', 'power-automate', 'property-manager-ai',
    'reactive-dog-walking', 'reliable-recall', 'rescue-dog-first-90-days',
    'small-fleet-maintenance', 'solar-panel-owners', 'underfloor-heating-owners',
    'vending-machine-route', 'youth-soccer-coaching'
  ]);
  const classifyRoute = path => {
    if (routes[path]) return routes[path];
    const parts = path.split('/').filter(Boolean);
    if (parts.length !== 2) return null;
    if (parts[0] === 'books') return ['books', 'book', parts[1]];
    if (guideRoots.has(parts[0])) return [parts[0], 'guide', parts[1]];
    return null;
  };
  const current = classifyRoute(location.pathname);
  if (!current) return;
  const consent = () => { try { return localStorage.getItem('mlp-analytics-consent') === 'granted'; } catch { return false; } };
  const campaignRules = {
    construction_202610: {
      sources: ['pinterest', 'tiktok', 'youtube'],
      contents: ['a1_markup', 'a2_profit_fade', 'a3_handoff']
    },
    fleet_202610: {
      sources: ['pinterest', 'tiktok', 'youtube'],
      contents: ['b1_due_point', 'b2_booking', 'b3_weekly_review']
    },
    landscape_bid_2026_11: {
      sources: ['youtube', 'pinterest', 'tiktok', 'instagram', 'linkedin'],
      contents: [
        'v01_busy_job', 'v02_markup', 'v03_missing_costs',
        'v04_excel_demo', 'v05_job_actual',
        'p01_checklist', 'p02_markup', 'p03_estimate',
        'c01_costs', 'post01_bid'
      ]
    },
    construction_pilot_2026_10: {
      sources: ['pinterest', 'youtube', 'linkedin'],
      contents: [
        'pin01', 'pin02', 'pin03', 'pin04', 'pin05', 'pin06',
        'video01_markup', 'video01_product', 'video02_profit',
        'video02_product', 'video03_remaining', 'video03_product',
        'post01_markup', 'post02_remaining'
      ]
    }
  };
  const allowedCampaign = (source, name, content) => {
    const rule = Object.hasOwn(campaignRules, name) ? campaignRules[name] : null;
    return !!rule && rule.sources.includes(source) && rule.contents.includes(content);
  };
  // Fixed labels only: never retain a referring URL, prompt or arbitrary query.
  const aiHosts = {
    'chatgpt.com': 'chatgpt', 'chat.openai.com': 'chatgpt',
    'perplexity.ai': 'perplexity', 'www.perplexity.ai': 'perplexity',
    'claude.ai': 'claude', 'gemini.google.com': 'gemini',
    'copilot.microsoft.com': 'copilot'
  };
  let aiSource = '';
  const aiAttribution = () => {
    let incomingVisit = false;
    try {
      const tagged = new URLSearchParams(location.search).get('utm_source');
      const referrer = document.referrer ? new URL(document.referrer) : null;
      const incoming = (Object.hasOwn(aiHosts, tagged) ? aiHosts[tagged] : '') ||
        (referrer && Object.hasOwn(aiHosts, referrer.hostname) ? aiHosts[referrer.hostname] : '');
      if (incoming) {
        incomingVisit = true;
        aiSource = incoming;
        sessionStorage.setItem('mlp-ai-source', aiSource);
      } else if (!referrer || referrer.origin === location.origin) {
        const saved = sessionStorage.getItem('mlp-ai-source');
        if (Object.values(aiHosts).includes(saved)) aiSource = saved;
      } else {
        // Another external source starts a new journey in this tab.
        aiSource = '';
        sessionStorage.removeItem('mlp-ai-source');
      }
    } catch { /* Referrer parsing and session storage are optional. */ }
    return incomingVisit;
  };
  let campaign = {};
  const attribution = () => {
    try {
      const query = new URLSearchParams(location.search);
      const source = query.get('utm_source'), name = query.get('utm_campaign'), content = query.get('utm_content');
      if (allowedCampaign(source, name, content)) {
        campaign = {campaign_source: source, campaign_name: name, campaign_content: content};
        sessionStorage.setItem('mlp-growth-campaign', JSON.stringify(campaign));
        return true;
      }
      const saved = JSON.parse(sessionStorage.getItem('mlp-growth-campaign') || '{}');
      if (allowedCampaign(saved.campaign_source, saved.campaign_name, saved.campaign_content)) campaign = saved;
    } catch { /* Storage is optional. */ }
    return false;
  };
  const send = (name, extra = {}) => {
    if (!consent() || typeof window.gtag !== 'function') return false;
    window.gtag('event', name, {campaign_group: current[0], page_kind: current[1], page_id: current[2], ...campaign, ...(aiSource ? {ai_source: aiSource} : {}), ...extra});
    return true;
  };
  let entered = false;
  const enter = () => {
    if (entered || !consent()) return;
    const incomingAi = aiAttribution();
    const isCampaign = attribution();
    entered = send(current[1] === 'tool' ? 'tool_entry' : 'funnel_page_entry');
    if (isCampaign) send('campaign_entry');
    if (incomingAi) send('ai_referred_entry');
  };
  enter();
  window.addEventListener('mlp:analytics-consent', event => {
    if (event.detail === 'granted') enter();
    else {
      campaign = {};
      aiSource = '';
      try { sessionStorage.removeItem('mlp-growth-campaign'); sessionStorage.removeItem('mlp-ai-source'); } catch { /* Optional storage. */ }
    }
  });
  // A valid explicit calculation, never the prefilled example or each keystroke.
  if (current[2] === 'dropout_log') {
    document.addEventListener('dropout-added', () => send('dropout_logged'));
    document.addEventListener('click', event => {
      if (event.target.id === 'save') send('dropout_save_click');
      if (event.target.id === 'copy') send('dropout_copy_click');
      if (event.target.id === 'csv') send('dropout_csv_click');
      if (event.target.id === 'print') send('dropout_print_click');
    });
  }
  if (current[2] === 'room_board') {
    document.addEventListener('room-board-reviewed', () => send('room_board_reviewed'));
    document.addEventListener('room-board-adjusted', () => send('room_board_adjusted'));
    document.addEventListener('click', event => {
      if (event.target.id === 'csv') send('room_board_csv_click');
      if (event.target.id === 'paper') send('room_board_print_click');
    });
  }
  if (current[2] === 'heat_bill') {
    document.addEventListener('heat-bill-compared', () => send('heat_bill_compared'));
    document.addEventListener('click', event => {
      if (event.target.id === 'export') send('heat_bill_csv_click');
      if (event.target.id === 'print') send('heat_bill_print_click');
    });
  }
  let calculated = false;
  document.addEventListener('submit', event => {
    if (current[2] !== 'heat_cost' || event.target?.id !== 'heat-cost-form' || calculated) return;
    if (document.getElementById('heat-results')?.hidden === false) calculated = send('heat_pump_calculator_used');
  });
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link || !consent()) return;
    let url;
    try { url = new URL(link.href, location.href); } catch { return; }
    if (url.origin === location.origin && (
      (current[2] === 'us_heat_rates' && url.pathname === '/downloads/us-heat-pump-running-cost-by-state.csv') ||
      (current[2] === 'us_labor_costs' && url.pathname === '/downloads/construction-labor-cost-reference.csv')
    )) send('reference_csv_click');
    const destination = url.origin === location.origin ? classifyRoute(url.pathname) : null;
    if (destination?.[1] === 'product' && current[1] === 'tool') send('tool_to_product', {destination_id: destination[2]});
    if (destination?.[1] === 'book' && current[1] === 'tool') send('tool_to_book', {destination_id: destination[2]});
    if (destination?.[1] === 'tool' && current[1] === 'guide') send('guide_to_tool', {destination_id: destination[2]});
    if (destination?.[1] === 'product' && current[1] === 'book') send('book_to_product', {destination_id: destination[2]});
    if (destination?.[1] === 'product' && current[1] === 'guide') send('guide_to_product', {destination_id: destination[2]});
    if (destination?.[1] === 'book' && current[1] === 'guide') send('guide_to_book', {destination_id: destination[2]});
    const isEtsy = ['etsy.com', 'www.etsy.com'].includes(url.hostname) && /^\/listing\/\d+/.test(url.pathname);
    if (current[1] === 'product' && (isEtsy || url.hostname === 'buy.stripe.com')) send('product_checkout_click', {checkout_provider: isEtsy ? 'etsy' : 'stripe'});
    // Record retailer intent, never claim that an Amazon sale happened.
    // Exact host allowlist avoids lookalike domains and other outbound links.
    const amazonUk = ['www.amazon.co.uk', 'amazon.co.uk'].includes(url.hostname);
    const amazonUs = ['www.amazon.com', 'amazon.com'].includes(url.hostname);
    if (current[1] === 'book' && (amazonUk || amazonUs) && /^\/dp\/[A-Z0-9]{10}\/?$/.test(url.pathname)) {
      send('book_retailer_click', {checkout_provider: amazonUk ? 'amazon_uk' : 'amazon_us'});
    }
  });
})();
