import express from 'express';
import cors from 'cors';
import { getDealsWithDetails, users, customers, deals, stages } from './src/data/mockData.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// GET /api/deals → retorna todos los deals
app.get('/api/deals', (req, res) => {
  res.json(getDealsWithDetails());
});

// GET /api/deals/stats → retorna: total_revenue, active_deals, win_rate, avg_deal_size
app.get('/api/deals/stats', (req, res) => {
  let total_revenue = 0;
  let active_deals = 0;
  let wonDealsCount = 0;
  let closedDealsCount = 0;

  deals.forEach(deal => {
    if (deal.status === 'won') {
      total_revenue += deal.amount;
      wonDealsCount++;
      closedDealsCount++;
    } else if (deal.status === 'open') {
      active_deals++;
    } else if (deal.status === 'lost') {
      closedDealsCount++;
    }
  });

  const win_rate = closedDealsCount > 0 ? (wonDealsCount / closedDealsCount) * 100 : 0;
  const avg_deal_size = wonDealsCount > 0 ? total_revenue / wonDealsCount : 0;

  res.json({
    total_revenue,
    active_deals,
    win_rate,
    avg_deal_size
  });
});

// GET /api/clientes → retorna todos los clientes
app.get('/api/clientes', (req, res) => {
  // Opcionalmente podemos incluir los deals que tienen
  const clientesConStats = customers.map(customer => {
    const customerDeals = deals.filter(d => d.customer_id === customer.id);
    return {
      ...customer,
      total_deals: customerDeals.length
    };
  });
  res.json(clientesConStats);
});

// GET /api/vendedores → retorna todos los usuarios con sus métricas
app.get('/api/vendedores', (req, res) => {
  const vendedoresStats = users.map(user => {
    const userDeals = deals.filter(d => d.owner_id === user.id && d.status === 'won');
    const revenue_generado = userDeals.reduce((sum, deal) => sum + deal.amount, 0);
    const deals_ganados = userDeals.length;
    
    const cumplimiento_cuota = user.quota_amount > 0 
      ? (revenue_generado / user.quota_amount) * 100 
      : 0;

    return {
      ...user,
      deals_ganados,
      revenue_generado,
      cumplimiento_cuota
    };
  });
  
  res.json(vendedoresStats);
});

// GET /api/pipeline → retorna los deals agrupados por stage_id con el total acumulado por etapa
app.get('/api/pipeline', (req, res) => {
  const allDeals = getDealsWithDetails();
  
  const pipelineStats = stages.map(stage => {
    const stageDeals = allDeals.filter(d => d.stage_id === stage.id && d.status === 'open');
    const total_acumulado = stageDeals.reduce((sum, deal) => sum + deal.amount, 0);
    
    return {
      stage_id: stage.id,
      stage_name: stage.name,
      total_acumulado,
      deals: stageDeals
    };
  });

  // Agregar Won y Lost para completar el panorama
  const wonDeals = allDeals.filter(d => d.status === 'won');
  const lostDeals = allDeals.filter(d => d.status === 'lost');

  pipelineStats.push({
    stage_id: 'won',
    stage_name: 'Won',
    total_acumulado: wonDeals.reduce((sum, d) => sum + d.amount, 0),
    deals: wonDeals
  });

  pipelineStats.push({
    stage_id: 'lost',
    stage_name: 'Lost',
    total_acumulado: lostDeals.reduce((sum, d) => sum + d.amount, 0),
    deals: lostDeals
  });

  res.json(pipelineStats);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
