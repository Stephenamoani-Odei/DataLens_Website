import PageShell from '../components/PageShell.jsx';
import { contact } from '../data/content.js';
const text = {
  'Privacy Policy': [
    ['Information we collect','When you contact us we collect your name, email address, phone number and the details of your enquiry. We also collect basic, anonymous usage data to improve this website.'],
    ['How we use it','We use your information only to respond to enquiries, provide our services and improve our website. We do not sell your personal data.'],
    ['Data security','We use reasonable technical and organisational measures to protect your information from loss or unauthorised access.'],
    ['Your rights','You may request access to, correction of or deletion of your personal data at any time by contacting us.'],
  ],
  'Terms and Conditions': [
    ['Use of this website','By using this website you agree to these terms. The content is provided for general information and may change without notice.'],
    ['Services','Specific project scope, pricing and timelines are agreed in writing with each client before work begins.'],
    ['Intellectual property','All content, logos and designs on this website belong to DataLens unless stated otherwise.'],
    ['Liability','DataLens is not liable for any loss arising from the use of information on this website.'],
  ],
};
export default function LegalPage({ title }) {
  return <PageShell><h1 className="mb-2 text-4xl font-bold">{title}</h1><p className="mb-8 text-sm text-slate">Last updated: 1 December 2026</p>
    {(text[title] || []).map(([h, p]) => <section key={h} className="mb-6"><h2 className="mb-2 text-xl font-bold">{h}</h2><p className="text-slate">{p}</p></section>)}
    <p className="text-slate">Questions? Contact us at {contact.email}.</p></PageShell>;
}
