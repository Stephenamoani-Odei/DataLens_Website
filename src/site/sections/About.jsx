import Section from '../components/Section.jsx';
import { useState } from 'react';
import Button from '../components/Button.jsx';
import A from '../components/A.jsx';
import { LinkedInIcon } from '../components/SocialIcons.jsx';
import godfred from '../../assets/godfred.jpeg';
import stephen from '../../assets/stephen.jpeg';
import abstract from '../../assets/—Pngtree—abstract geometric design with lines_16618666 (1).jpeg';
// Founder backgrounds supplied by the DataLens team.
const team = [
  { id: 'godfred', src: godfred, name: 'Godfred Andoh Blay', role: 'Founder', description: 'Godfred is a backend developer with experience in Python, Java, PHP and JavaScript, bringing a practical software development perspective to DataLens.', biography: 'His background centres on the behind-the-scenes logic that powers digital applications—from processing information to connecting different parts of a system. Having worked on multiple projects alongside Stephen, he brings hands-on experience and a collaborative approach to solving development challenges. At DataLens, his focus is on building reliable foundations for useful software, with attention to clear logic, maintainability and real business needs.' },
  { id: 'stephen', src: stephen, name: 'Stephen Odei Amoani', role: 'Co-Founder', description: 'Stephen Odei Amoani is the Co-Founder of DataLens, with experience in React, JavaScript, TypeScript and Python, complemented by a background in cybersecurity and data analysis.', biography: 'Stephen combines frontend development, security awareness and data analysis to approach digital challenges from multiple perspectives. His Python experience includes learning through Stanford University, adding to the skills he brings to software development and working with data. He has collaborated with Godfred Andoh Blay on multiple projects, bringing their complementary strengths together to turn ideas into practical solutions. At DataLens, Stephen focuses on creating intuitive digital experiences, considering security throughout development and using data to inform decisions.' },
];
const card = 'rounded-2xl border border-line bg-panel p-6';
const professionalProfiles = {
  godfred: 'https://www.linkedin.com/in/godfred-andoh-blay/',
  stephen: 'https://www.linkedin.com/in/stephen-odei-amoani-42a99b343/',
};
export default function About() {
  const [expanded, setExpanded] = useState({});
  return (
    <div className="relative overflow-hidden">
      <img src={abstract} alt="" aria-hidden="true" loading="lazy" className="about-backdrop pointer-events-none absolute inset-0 h-full w-full select-none object-cover" />
      <Section id="about" eyebrow="About Us" title="Technology With Purpose. Solutions That Matter." className="relative z-10"
        intro="DataLens is an IT and digital solutions company focused on creating software products and technology-driven services that solve real-world challenges. We combine creativity, technical expertise and innovation to deliver solutions that make everyday business operations smarter and more efficient.">
        <div className="grid gap-6 md:grid-cols-2">
          <div data-r className={card}><h3 className="mb-2 font-bold text-cyan">Our Mission</h3><p className="text-slate">To create innovative digital solutions and software products that simplify processes, solve real-world problems and empower businesses through technology.</p></div>
          <div data-r className={card}><h3 className="mb-2 font-bold text-cyan">Our Vision</h3><p className="text-slate">To become a trusted technology partner recognised for developing impactful digital products and intelligent solutions.</p></div>
        </div>
        <h3 data-r className="mb-4 mt-12 font-heading text-2xl font-bold">Meet the Founders</h3>
        <div className="grid gap-6 sm:grid-cols-2">
          {team.map(({id, src, name, role, description, biography}, i) => <figure key={id} data-scroll-entry={i === 0 ? 'fade-right' : 'fade-left'} className="founder-portrait overflow-hidden rounded-2xl border border-line bg-panel">
            <img src={src} alt={`${name}, ${role} of DataLens`} loading="eager" className="aspect-[4/5] w-full object-cover object-top" />
            <figcaption className="p-5">
              <p className="font-bold">{name}</p><p className="text-sm text-cyan">{role}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate">{description}</p>
              <div id={`founder-bio-${id}`} hidden={!expanded[id]} className="mt-3 text-sm leading-relaxed text-slate">
                <p>{biography}</p>
                <A href={professionalProfiles[id]} target="_blank" rel="noopener noreferrer" aria-label={`${name} on LinkedIn (opens in a new tab)`} className="mt-4 inline-flex items-center gap-2 text-cyan underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"><LinkedInIcon size={16} aria-hidden="true" />View LinkedIn profile</A>
              </div>
              <Button type="button" variant="secondary" aria-expanded={Boolean(expanded[id])} aria-controls={`founder-bio-${id}`} aria-label={`${expanded[id] ? 'Read less' : 'Read more'} about ${name}`} onClick={() => setExpanded(previous => ({ ...previous, [id]: !previous[id] }))} className="mt-4 w-auto! justify-start! rounded-none! border-0! p-0! text-cyan underline-offset-4 hover:underline">{expanded[id] ? 'Read less' : 'Read more'}</Button>
            </figcaption>
          </figure>)}
        </div>
        <div data-r className="mt-6 flex flex-wrap gap-3">
          {['Custom Software','Web & Mobile','Data & BI','Cloud','Automation','Consulting'].map(t => <span key={t} className="rounded-full border border-line px-4 py-1.5 text-sm text-slate">{t}</span>)}
        </div>
      </Section>
    </div>
  );
}
