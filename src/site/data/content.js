export const nav = [['Home','home'],['About Us','about'],['Solutions','solutions'],['Products','products'],['Industries','industries'],['News & Blog','insights'],['Contact','contact']];
export const why = [
  { icon: 'Lightbulb', title: 'Innovation First', text: 'We explore modern technologies to create relevant digital solutions.' },
  { icon: 'Users', title: 'User-Centred Design', text: 'We prioritise usability and practical customer experiences.' },
  { icon: 'TrendingUp', title: 'Scalable Solutions', text: 'We design systems that can evolve as businesses grow.' },
  { icon: 'ShieldCheck', title: 'Reliable Technology', text: 'We focus on quality, performance and maintainability.' },
  { icon: 'Handshake', title: 'Customer-Focused Approach', text: 'We work towards solutions that address actual business needs.' },
];
export const steps = [
  ['01','Discover','Understand the client\'s needs, challenges and business objectives.'],
  ['02','Design','Develop the solution architecture, user experience and project strategy.'],
  ['03','Develop','Build, test and refine the digital solution.'],
  ['04','Deliver & Support','Launch the solution and provide agreed maintenance and support.'],
];
import pDash from '../../assets/project_dashboard.jpg';
import pBook from '../../assets/project_booking.jpg';
import pAuto from '../../assets/project_automation.jpg';
import iTech from '../../assets/insight_ai_business.jpg';
import iAuto from '../../assets/insight_automation.jpg';
import iDigi from '../../assets/insight_digital.jpg';
import tAma from '../../assets/persona_ama_mensah.jpg';
import tKwame from '../../assets/persona_kwame_boateng.jpg';
import tEfua from '../../assets/persona_efua_asante.jpg';
// Mock projects for now; replace with real client work.
export const projects = [
  { id: 'logistics-operations-dashboard', name: 'Logistics Operations Dashboard', image: pDash, category: 'Data', stack: ['React','Node.js','PostgreSQL'], description: 'A real-time dashboard for a regional logistics company tracking fleets and deliveries.', challenge: 'Delivery data was scattered across spreadsheets and phone calls.', solution: 'A central dashboard pulling live trip, fuel and delivery data into one view.', outcome: 'Managers spot delays early and plan routes with confidence.' },
  { id: 'salon-booking-web-app', name: 'Salon Booking Web App', image: pBook, category: 'Web', stack: ['React','Supabase'], description: 'An online booking app for a chain of beauty salons.', challenge: 'Appointments were managed by phone, causing double bookings.', solution: 'Self-service booking with reminders and staff calendars.', outcome: 'Fewer no-shows and a smoother front desk.' },
  { id: 'invoice-workflow-automation', name: 'Invoice Workflow Automation', image: pAuto, category: 'Automation', stack: ['Node.js','APIs'], description: 'Automated invoice processing for a growing distribution business.', challenge: 'Invoices were typed in by hand, slowing down payments.', solution: 'Automatic invoice capture, approval steps and accounting sync.', outcome: 'Faster approvals and far fewer data entry errors.' },
];
export const testimonials = [
  { name: 'Ama Mensah', role: 'Operations Manager', company: '',
     image: tAma, text: 'DataLens gave us one clear view of our entire fleet. We now catch problems before our customers do.' },
  { name: 'Kwame Boateng', role: 'Founder', company: '', 
    image: tKwame, text: 'The booking app was delivered on time and our clients love it. The team explained everything in plain language.' },
  { name: 'Efua Asante', role: 'Finance Lead', company: '',
     image: tEfua, text: 'Automating our invoices saved hours every week. DataLens felt like part of our own team.' },
];
export const values = [
  ['Craft','We care about the details that make software feel effortless.'],
  ['Clarity','Plain communication and transparent project delivery.'],
  ['Longevity','Maintainable systems built to last and evolve.'],
];
// Mock articles for now.
export const insights = [
  { slug: 'ai-for-small-businesses', image: iTech, category: 'Technology', date: '2026-11-18', title: 'How Small Businesses Can Start Using AI Today', excerpt: 'Practical, low-cost ways to put AI to work in customer service, sales and reporting.', body: 'AI is no longer only for large companies. Small businesses can start with simple tools: chat assistants that answer common customer questions, automatic summaries of sales data, and smart suggestions for stock reordering. The key is to begin with one clear problem, measure the result, and grow from there. At DataLens we help teams pick the right first project and build it safely around their existing systems.' },
  { slug: 'automate-repetitive-work', image: iAuto, category: 'Business Automation', date: '2026-10-29', title: '5 Repetitive Tasks Every Business Should Automate', excerpt: 'From invoices to reminders, these everyday tasks are quick wins for automation.', body: 'Invoice entry, payment reminders, report generation, appointment confirmations and data backups are tasks almost every business repeats daily. Automating them frees your team for higher-value work and reduces costly errors. Start by listing the tasks your staff do the same way every week, then estimate the time each one takes. The biggest time-savers are usually the best place to begin.' },
  { slug: 'digital-transformation-roadmap', image: iDigi, category: 'Digital Transformation', date: '2026-10-07', title: 'A Simple Roadmap for Digital Transformation', excerpt: 'Digital transformation does not have to be overwhelming. Here is a step-by-step approach.', body: 'Successful digital transformation starts with people and processes, not technology. First, map how work flows through your business today. Next, identify the bottlenecks that cost the most time or money. Then choose tools that fix those problems, roll them out in stages, and train your team along the way. Small, steady improvements add up to lasting change.' },
];
export const contact = { email: 'info@datalens.tech', socials: [['LinkedIn','https://www.linkedin.com'],['X','https://x.com'],['GitHub','https://github.com']] };
