import { insights, projects } from './content.js';

// Sample editorial content until DataLens supplies its own news.
export const articles = [
  {
    slug: 'inside-the-insightboard-demo', type: 'News', category: 'Product Updates',
    date: '2026-12-04', author: 'DataLens Editorial', image: projects[0].image,
    title: 'Inside the InsightBoard Demo: A Clearer View of Operations',
    excerpt: 'A look at our sample logistics dashboard and the everyday decisions it brings into focus.',
    body: 'Our InsightBoard demonstration brings delivery status, fleet activity and operational reporting into one place. Built around a sample logistics business, it explores how a team could move from scattered spreadsheets to a shared view of its work.\n\nThe dashboard puts delayed deliveries and activity trends alongside everyday performance indicators. Instead of opening several reports, an operations manager can see which questions need attention and investigate the underlying data.\n\nThis is a demonstration project, not a client announcement. The next step for a real implementation would be to agree on useful measures, connect reliable data sources and test the dashboard with the people who will use it.',
  },
  {
    slug: 'behind-the-booking-demo', type: 'News', category: 'Project Spotlight',
    date: '2026-11-26', author: 'DataLens Editorial', image: projects[1].image,
    title: 'Project Spotlight: Making Appointment Booking Simpler',
    excerpt: 'Our sample salon booking experience explores a smoother journey for customers and front-desk teams.',
    body: 'Booking an appointment should be straightforward. Our salon booking demonstration explores a journey where customers can choose a service, check availability and request a suitable time without a long exchange of messages.\n\nFor staff, the sample project centres on a shared calendar and clear appointment information. It shows how a well-designed booking process could reduce confusion and make it easier to prepare for the day.\n\nThe project is an illustrative example rather than a live customer rollout. A production version would need clear cancellation rules, privacy safeguards and confirmation messages that fit the business.',
  },
  ...insights.map(article => ({ ...article, type: 'Blog', author: 'DataLens Editorial' })),
].sort((a, b) => b.date.localeCompare(a.date));

export function filterArticles(type) {
  return type === 'All' ? articles : articles.filter(article => article.type === type);
}

export function formatArticleDate(date) {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));
}