// Mock products for now; replace with real data without touching components.
import bizdesk from '../../assets/product_bizdesk.jpg';
import insightboard from '../../assets/product_insightboard.jpg';
import stockflow from '../../assets/product_stockflow.jpg';
export const products = [
  { id: 'bizdesk', name: 'BizDesk', icon: 'Layers', category: 'Business Management',
    description: 'An all-in-one workspace for small and growing businesses to manage customers, invoices, staff and daily tasks from a single dashboard.',
    features: ['Customer and invoice management', 'Staff roles and task tracking', 'Mobile money and card payment records'], image: bizdesk, demo: true, href: '#contact' },
  { id: 'insightboard', name: 'InsightBoard', icon: 'Gauge', category: 'Analytics',
    description: 'Turn spreadsheets and business data into live dashboards and clear reports, so decisions are based on facts, not guesswork.',
    features: ['Connect Excel, Google Sheets and databases', 'Live KPI dashboards', 'Scheduled email reports'], image: insightboard, demo: true, href: '#contact' },
  { id: 'stockflow', name: 'StockFlow', icon: 'Boxes', category: 'Operations',
    description: 'Inventory and order management that keeps stock levels, suppliers and deliveries in sync across every branch.',
    features: ['Multi-branch stock tracking', 'Low-stock alerts', 'Purchase and delivery tracking'], image: stockflow, demo: false, href: '#contact' },
];
