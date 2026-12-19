'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Cloud, Code2, Database, Download, Github, Layers3, Mail, ServerCog, X, Menu, Linkedin, Phone, GraduationCap, PlaneTakeoff } from 'lucide-react';
import ThemeToggle from '../theme-toggle';
import BackToTop from '../back-to-top';
import styles from './concept.module.css';

const capabilities = [
  { icon: ServerCog, number: '01', title: 'Backend systems', copy: 'Laravel, PHP, REST APIs, GraphQL, queues and background jobs.' },
  { icon: Database, number: '02', title: 'Data & performance', copy: 'MySQL, query optimization, caching and controlled data migrations.' },
  { icon: Cloud, number: '03', title: 'Cloud infrastructure', copy: 'AWS, Azure, containers, application gateways and production releases.' },
  { icon: Layers3, number: '04', title: 'Business integrations', copy: 'Payment gateways, MMQR, bulk SMS and operational automation.' },
];

const experience = [
  ['2026 — PRESENT', 'Full-Stack Developer', 'Brndwrx', 'CRM · Mobile APIs · Production'],
  ['2023 — 2025', 'Senior Backend Engineer', 'Impulseinternational', 'Laravel · Azure migration · Reliability'],
  ['2022 — 2023', 'Full-Stack Developer', 'WSmart (Lemonaide)', 'DMS · GraphQL · Vue.js'],
  ['2018 — 2022', 'Backend Developer', 'Bagan Innovation Technology', 'Payments · Content · Transactions'],
];

const archive = [
  ['Lemonaide DMS', 'AUTOMOTIVE DATA PLATFORM', '2022 — 2023', 'Laravel · Vue.js · GraphQL'],
  ['BaganPay', 'PAYMENT INTEGRATION', '2020 — 2022', 'Laravel · MySQL · Payment APIs'],
  ['School Management System', 'SCHOOL OPERATIONS', '2025 — NOW', 'REST APIs · MMQR · SMS'],
  ['Smile Shop', 'E-COMMERCE', '2024 — 2025', 'CMS · REST APIs · Payments'],
  ['Shwe Nar Sin', 'AUDIOBOOK PLATFORM', '2018 — 2022', 'Laravel · MySQL · Caching'],
  ['WunZinn To Home', 'ONLINE BOOKSTORE', '2019 — 2022', 'Laravel · MySQL · SMS'],
];

const projectDetails = {
  'Mojoenet CRM': { type:'ISP OPERATIONS PLATFORM', year:'2026 — Present', role:'Lead full-stack development', stack:'Laravel 12 · Livewire · MySQL', summary:'A unified operations portal for an internet service provider.', work:'Designed customer, lead, billing, payment, SMS, support-ticket and service workflows. Migrated legacy records and moved imports, invoices and bulk messaging into queued background jobs.', result:'Created one operational workspace and reduced manual handoffs across core ISP workflows.' },
  'Myanmar Teacher Platform': { type:'LEARNING MANAGEMENT SYSTEM', year:'2023 — 2025', role:'Senior Backend Engineer', stack:'Laravel · MySQL · Next.js · Azure', summary:'A scalable platform where teachers access courses, learning materials and certificates.', work:'Led backend development and migrated more than one million assets—about 800GB—from Amazon S3 to Azure Blob Storage. Designed the Container Apps deployment and Application Gateway routing.', result:'Completed the migration with near-zero downtime and improved production stability.' },
  'Air Thanlwin': { type:'MOBILE FLIGHT BOOKING API', year:'2026 — Present', role:'Backend API contributor', stack:'Laravel · REST APIs · Mobile integrations', summary:'Backend services supporting Air Thanlwin’s iOS and Android booking experience.', work:'Contributing dependable APIs for flight search, booking flows and production mobile integrations.', result:'A production-ready backend foundation for the airline’s mobile customer journey.' },
  'Lemonaide DMS': { type:'AUTOMOTIVE DATA PLATFORM', year:'2022 — 2023', role:'Full-Stack Developer', stack:'Laravel · Vue.js · GraphQL', summary:'A data management system for used-car records.', work:'Built Laravel and Vue.js workflows, developed GraphQL APIs and optimized backend data processing.', result:'Made complex vehicle records easier to manage and improved application responsiveness.' },
  'BaganPay': { type:'PAYMENT INTEGRATION', year:'2020 — 2022', role:'Backend Developer', stack:'Laravel · MySQL · Payment APIs', summary:'A payment platform handling financial transactions across integrated gateways.', work:'Developed Laravel APIs, integrated payment gateways and built real-time transaction tracking.', result:'Delivered reliable payment flows with clear transaction visibility.' },
  'School Management System': { type:'SCHOOL OPERATIONS', year:'Mar 2025 — Present', role:'Freelance Backend Developer', stack:'REST APIs · MMQR · SMS', summary:'A school operations backend connected to mobile applications.', work:'Built mobile APIs, automated fee invoices and SMS alerts, integrated MMQR, and tracked deposits, discounts and balances.', result:'Connected academic operations with clear, automated payment tracking.' },
  'Smile Shop': { type:'E-COMMERCE', year:'Nov 2024 — Feb 2025', role:'Freelance Developer', stack:'CMS · REST APIs · Payments', summary:'An online store CMS and API platform.', work:'Developed content-management tools and APIs, then integrated payment processing into checkout.', result:'Delivered a manageable commerce backend and connected checkout experience.' },
  'Shwe Nar Sin': { type:'AUDIOBOOK PLATFORM', year:'2018 — 2022', role:'Backend Developer', stack:'Laravel · MySQL · Caching', summary:'A subscription-based audiobook and content platform.', work:'Implemented subscriptions, content caching, publishing workflows and backend APIs.', result:'Supported high-volume content access through reliable publishing and caching tools.' },
  'WunZinn To Home': { type:'ONLINE BOOKSTORE', year:'2019 — 2022', role:'Backend Developer', stack:'Laravel · MySQL · SMS', summary:'An online bookstore with operational and customer communication tools.', work:'Built the backend, SMS notifications, reporting and content-management features.', result:'Connected commerce, reporting and customer updates in one maintainable system.' },
} as const;

type ProjectName = keyof typeof projectDetails;

export default function ConceptPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [selectedProject,setSelectedProject] = useState<ProjectName|null>(null);
  const detail = selectedProject ? projectDetails[selectedProject] : null;
  useEffect(() => {
    if (selectedProject) dialog.current?.showModal();
  }, [selectedProject]);

  useEffect(()=>{
    if (!('IntersectionObserver' in window)) return;
    const elements = document.querySelectorAll<HTMLElement>('[data-journal-reveal]');
    const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.removeAttribute('data-pending');observer.unobserve(entry.target);}
    }),{threshold:.12,rootMargin:'0px 0px -55px'});
    elements.forEach(element => {
      element.setAttribute('data-pending', '');
      observer.observe(element);
    });
    return()=>observer.disconnect();
  },[]);
  return <main className={styles.site}>
    <BackToTop/>
    <header className={styles.header}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false); }}
      onKeyDown={event => {
        if (menuOpen && event.key === 'Escape') {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}>
      <Link href="/" onClick={()=>setMenuOpen(false)} className={styles.brand}>KMS</Link>
      <button ref={menuButton} className={styles.menu} aria-expanded={menuOpen}
        aria-controls="navigation" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav id="navigation" aria-label="Main" data-open={menuOpen} onClick={()=>setMenuOpen(false)}>
        <a href="#cases">Case studies</a><a href="#capabilities">Capabilities</a>
        <a href="#archive">Archive</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
      </nav>
      <div className={styles.headerActions}><ThemeToggle/><a href="/Kaung_Myat_San.pdf" download className={styles.back}>CV <Download size={14}/></a></div>
    </header>

    <section className={styles.hero}>
      <div className={styles.heroMeta}><span><i/> AVAILABLE FOR SENIOR BACKEND ROLES</span><span>BANGKOK · THAILAND</span></div>
      <h1>I build backend systems <br/>businesses <em>depend on.</em></h1>
      <div className={styles.heroBottom}>
        <p>I’m <strong>Kaung Myat San</strong>, a senior backend engineer with 8+ years building Laravel applications for education, payments and internet services.</p>
        <div className={styles.heroActions}><a href="#cases">Explore case studies <ArrowUpRight size={17}/></a><a href="/Kaung_Myat_San.pdf" download>Download CV <Download size={15}/></a></div>
      </div>
      <div className={styles.systemLine}><span>REQUEST</span><i/><b>API</b><i/><b>QUEUE</b><i/><b>DATABASE</b><i/><span>RESPONSE</span></div>
    </section>

    <section className={styles.metrics} data-journal-reveal>
      <div><strong>8+</strong><span>YEARS IN PRODUCTION</span></div>
      <div><strong>1M+</strong><span>ASSETS MIGRATED</span></div>
      <div><strong>~800<small>GB</small></strong><span>MOVED TO AZURE</span></div>
      <div className={styles.metricText}><Code2/><p>Architecture to release.<br/>Ownership throughout.</p></div>
    </section>

    <section className={styles.cases} id="cases">
      <div className={styles.sectionIntro} data-journal-reveal><span>01 / CASE STUDIES</span><h2>Selected systems.<br/><em>Measured outcomes.</em></h2><p>Three production platforms showing how I approach operational complexity, scale and reliability.</p></div>

      <article className={`${styles.case} ${styles.caseDark}`} data-journal-reveal>
        <div className={styles.caseVisual}><img src="/mojoenet-crm.png" alt="Mojoenet CRM sign-in screen"/><span>CASE / 01</span></div>
        <div className={styles.caseCopy}><div className={styles.caseLabel}>ISP OPERATIONS · 2026 — PRESENT</div><h3>Mojoenet CRM</h3><p>Replacing fragmented ISP workflows with one operational system for customers, billing, payments, SMS and support.</p><dl><div><dt>ROLE</dt><dd>Lead full-stack development</dd></div><div><dt>STACK</dt><dd>Laravel 12 · Livewire · MySQL</dd></div><div><dt>RESULT</dt><dd>Unified operations and automated workflows</dd></div></dl><button className={styles.caseLink} onClick={()=>setSelectedProject('Mojoenet CRM')}>Read the system story <ArrowUpRight size={17}/></button></div>
      </article>

      <article className={styles.case} data-journal-reveal>
        <div className={styles.caseCopy}><div className={styles.caseLabel}>EDUCATION PLATFORM · 2023 — 2025</div><h3>Myanmar Teacher Platform</h3><p>Scaling a national learning platform while moving more than one million assets across cloud providers.</p><div className={styles.largeResult}><strong>~800GB</strong><span>MIGRATED WITH<br/>NEAR-ZERO DOWNTIME</span></div><dl><div><dt>ROLE</dt><dd>Senior Backend Engineer</dd></div><div><dt>STACK</dt><dd>Laravel · MySQL · Next.js · Azure</dd></div></dl><button className={styles.caseLink} onClick={()=>setSelectedProject('Myanmar Teacher Platform')}>Read the migration story <ArrowUpRight size={17}/></button></div>
        <div className={styles.caseVisual}><img src="/myanmar-teacher-platform.png" alt="Myanmar Teacher Platform homepage"/><span>CASE / 02</span></div>
      </article>

      <article className={`${styles.case} ${styles.airCase}`} data-journal-reveal>
        <div className={styles.routeVisual}><span>RGN<small>YANGON</small></span><i/><PlaneTakeoff size={28}/><i/><span>BKK<small>BANGKOK</small></span><div>SEARCH → BOOK → FLY</div></div>
        <div className={styles.caseCopy}><div className={styles.caseLabel}>MOBILE BOOKING API · 2026 — PRESENT</div><h3>Air Thanlwin</h3><p>Backend APIs supporting the airline’s iOS and Android booking experience, from flight search to confirmed journey.</p><dl><div><dt>FOCUS</dt><dd>Dependable mobile integrations</dd></div><div><dt>DELIVERY</dt><dd>Production-ready API services</dd></div></dl><button className={styles.caseLink} onClick={()=>setSelectedProject('Air Thanlwin')}>View project scope <ArrowUpRight size={17}/></button></div>
      </article>
    </section>

    <section className={styles.capabilities} id="capabilities">
      <div className={styles.sectionIntro} data-journal-reveal><span>02 / CAPABILITIES</span><h2>What I bring<br/><em>to the system.</em></h2></div>
      <div className={styles.capabilityGrid} data-journal-reveal>{capabilities.map(({icon:Icon,...item})=><article key={item.number}><div><span>{item.number}</span><Icon size={22}/></div><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div>
    </section>

    <section className={styles.archive} id="archive">
      <div className={styles.sectionIntro} data-journal-reveal><span>03 / PROJECT ARCHIVE</span><h2>More systems.<br/><em>Same ownership.</em></h2><p>A compact record of additional platforms across automotive data, payments, education, commerce and content.</p></div>
      <div className={styles.archiveTable} data-journal-reveal>{archive.map((project,index)=><button className={styles.archiveRow} key={project[0]} onClick={()=>setSelectedProject(project[0] as ProjectName)}><span>{String(index+1).padStart(2,'0')}</span><h3>{project[0]}<small>{project[1]}</small></h3><p>{project[3]}</p><time>{project[2]}</time><ArrowUpRight size={17}/></button>)}</div>
    </section>

    <section className={styles.experience} id="experience">
      <div className={styles.sectionIntro} data-journal-reveal><span>04 / EXPERIENCE</span><h2>Eight years.<br/><em>Four chapters.</em></h2></div>
      <div className={styles.experienceTable} data-journal-reveal>{experience.map(row=><article key={row[2]}><span>{row[0]}</span><h3>{row[1]}<small>{row[2]}</small></h3><p>{row[3]}</p></article>)}</div>
      <div className={styles.education}>
        <GraduationCap size={24}/><div><strong>Bachelor of Computer Science</strong>
        <p>Computer University, Pyay, Myanmar</p></div><span>Dec 2012 — Aug 2017</span>
      </div>
    </section>

    <section id="contact" className={styles.contact} data-journal-reveal>
      <div><span>OPEN TO THE RIGHT CHALLENGE</span><h2>Need a stronger<br/><em>backend foundation?</em></h2></div>
      <div className={styles.contactRight}><p>Let’s talk about the system behind your next product, migration or operational platform.</p><a href="mailto:kaungmyatsan154996@gmail.com">Start a conversation <ArrowUpRight size={18}/></a><div><a href="https://github.com/kms15496"><Github size={15}/> GitHub</a><a href="https://www.linkedin.com/in/kaung-myat-san-180b84162/"><Linkedin size={15}/> LinkedIn</a>
        <a href="tel:+66633705681"><Phone size={15}/> +66 63 370 5681</a></div></div>
    </section>

    <footer><span>KAUNG MYAT SAN © 2026</span><span>SENIOR BACKEND ENGINEER</span><a href="mailto:kaungmyatsan154996@gmail.com"><Mail size={15}/> EMAIL</a></footer>
    {detail&&<dialog ref={dialog} className={styles.projectDialog} aria-labelledby="project-dialog-title"
      onClose={()=>setSelectedProject(null)} onClick={event=>{if(event.target===event.currentTarget) dialog.current?.close()}}><div className={styles.dialogInner}><button className={styles.dialogClose} onClick={()=>dialog.current?.close()} aria-label="Close project details"><X size={20}/></button><div className={styles.dialogLabel}>{detail.type} · {detail.year}</div><h2 id="project-dialog-title">{selectedProject}</h2><p className={styles.dialogSummary}>{detail.summary}</p><div className={styles.dialogFacts}><div><span>ROLE</span><strong>{detail.role}</strong></div><div><span>STACK</span><strong>{detail.stack}</strong></div></div><div className={styles.dialogSection}><span>WHAT I BUILT</span><p>{detail.work}</p></div><div className={styles.dialogSection}><span>OUTCOME</span><p>{detail.result}</p></div></div></dialog>}
  </main>;
}
