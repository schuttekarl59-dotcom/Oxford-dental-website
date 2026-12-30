import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const clinic = 'Oxford Dental Centre'
const address = '162 Banbury Road, Oxford OX2 7BT'
const phone = '+44 1865 493372'
const urgent = '+44 7985 716665'
const tel = 'tel:+441865493372'
const emergencyTel = 'tel:+447985716665'
const assetPath = (file: string) => `${(import.meta as ImportMeta & { env: { BASE_URL: string } }).env.BASE_URL}assets/${file}`
const visitPath = '/first-visit'
const bookPath = '/appointment'
const treatmentPath = '/treatments'
const pages = [
  [treatmentPath, 'Treatments'], ['/emergencies', 'Emergencies'], ['/fees', 'Fees'],
  [visitPath, 'First visit'], ['/about', 'About'], ['/contact', 'Contact'],
] as const

const treatments = [
  ['general-dentistry', 'General Dentistry Services', 'Tooth-coloured fillings and general dental care.', 'ccc35ef1da3cd92d'],
  ['dentures', 'Dentures', 'Full, partial, immediate and implant-supported dentures.', 'ed951e4d69c6eb9c'],
  ['root-canal', 'Root Canal', 'Information about symptoms, treatment and aftercare.', 'e1d3012804556d85'],
  ['orthodontics', 'Orthodontic Treatment', 'Speak with the practice about assessment and available treatment options.', 'f3f121d499e08c11'],
  ['dental-implants', 'Dental Implants', 'Single and multiple implants, implant dentures, All-on-4/6/8, bone grafting and sinus grafting.', '780ee0c22738e966'],
  ['extractions', 'Oral & Teeth Extractions', 'Routine and complex extractions, wisdom teeth, frenectomies and pre-orthodontic extractions.', 'd1dbd69f048794ff'],
  ['cosmetic-dentistry', 'Cosmetic Dentistry', 'Veneers, composite bonding and professional whitening for a brighter, balanced smile.', '8aa3d7cd098ae184'],
  ['dental-crowns', 'Dental Crowns', 'Custom crowns restore strength, protect damaged teeth and blend with your natural smile.', '0e29ba16ac473739'],
  ['dental-bridges', 'Dental Bridges', 'Fixed restorations that close gaps, support your bite and restore everyday function.', 'a357395d61a2474d'],
  ['oral-hygiene', 'Oral Hygiene & Bad Breath', 'Professional cleaning, gum-health support and personalised advice for fresher breath.', 'd0f3087e6519f9a1'],
  ['wisdom-teeth', 'Wisdom Teeth', 'Assessment and treatment for painful, impacted or infected wisdom teeth.', 'e8a4281162bfc30c'],
  ['anxious-patients', 'Dental Care for Anxious Patients', 'Calm, compassionate appointments at your pace, with no pressure or judgement.', 'e7ee343fa686fc01'],
] as const

const featured = [
  [0, 'Prevent', 'General Dentistry', 'Tooth-coloured fillings and everyday care to help protect your natural smile.'],
  [1, 'Restore', 'Dentures', 'Comfortable, natural-looking solutions designed around your needs.'],
  [2, 'Preserve', 'Root Canal Treatment', 'Careful endodontic treatment to help preserve your natural tooth.'],
  [4, 'Replace', 'Dental Implants', 'Implant treatment and implant-supported options.'],
] as const

const fees = [
  ['Adult consultation', '£95'], ['Child consultation', '£65'], ['Hygiene appointment', 'From £89'],
  ['White filling', 'From £185'], ['Ceramic crown', 'From £795'], ['Teeth whitening', 'From £395'], ['Invisalign', 'From £3,250'],
] as const

const wrap = 'mx-auto w-[calc(100%-44px)] max-w-[1250px] lg:w-[86%]'
const panel = 'rounded-[18px] border border-edge bg-paper shadow-panel'
const title = 'font-heading text-[38px] leading-[1.05] font-semibold md:text-[clamp(44px,4.45vw,64px)]'
const subhead = 'font-heading text-[32px] leading-[1.08] font-semibold md:text-[42px]'
const homeHeading = 'font-display text-[36px] leading-[1.03] md:text-[48px]'
const paragraph = 'text-[16px] leading-[1.5] text-body'
const action = 'inline-flex min-h-11 items-center justify-center gap-1.5 bg-navy px-5 py-2 text-center font-copy-bold text-[13px] font-bold uppercase text-white hover:bg-[#245477]'
const textAction = 'inline-flex min-h-11 items-center gap-1.5 font-inter-semibold text-[12px] font-semibold hover:underline underline-offset-4'
const fieldStyle = 'mt-2 min-h-12 w-full min-w-0 rounded-lg border border-[#ccdbe5] bg-white px-3.5 py-2.5 font-copy text-[14px] font-normal text-navy placeholder:text-body'

const href = (path: string) => `#${path}`
const serviceHref = (slug: string) => `${treatmentPath}/${slug}`

function ButtonLink({ to = bookPath, children = 'Book an appointment', className = '', pill = false }: { to?: string; children?: ReactNode; className?: string; pill?: boolean }) {
  return <a href={to.startsWith('/') ? href(to) : to} className={`${action} ${pill ? 'rounded-full' : 'rounded-[14px] border border-gold shadow-panel'} ${className}`}>{children}</a>
}

function TextLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return <a href={href(to)} className={`${textAction} ${className}`}>{children}</a>
}

function Photo({ image, alt = '', className }: { image: string; alt?: string; className: string }) {
  const [failed, setFailed] = useState(false)
  return <div className={`relative overflow-hidden bg-[#e6ecef] ${className}`}>
    {failed
      ? <span className="absolute inset-0 grid place-items-center p-2 text-center text-sm text-body">Photograph unavailable</span>
      : <img src={assetPath(`${image}.png`)} alt={alt} className="absolute inset-0 size-full object-cover" onError={() => setFailed(true)} />}
  </div>
}

function Wordmark() {
  const [failed, setFailed] = useState(false)
  return <a href={href('/')} aria-label="Oxford Dental Centre home" className="flex h-[54px] w-[145px] shrink-0 items-center sm:h-[60px] sm:w-[170px] lg:h-[82px] lg:w-[238px]">
    {failed ? <span className="font-heading text-[21px] leading-none font-semibold sm:text-[24px]">{clinic}</span> : <img src={assetPath("10e16ef778f4187e.png")} alt="" className="size-full object-contain" onError={() => setFailed(true)} />}
  </a>
}

function SiteHeader({ route }: { route: string }) {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const isHome = route === '/'
  return <header className={isHome ? 'bg-page' : 'bg-[#fefcf6]'}>
    <div className="bg-navy text-white">
      <div className={`${wrap} flex min-h-[34px] items-center justify-between gap-4 font-inter-medium text-[12px] font-medium lg:min-h-[38px]`}>
        <span className="hidden md:block">INDEPENDENT DENTAL CARE IN THE HEART OF OXFORD</span>
        <div className="flex flex-wrap items-center gap-x-4"><a href={tel} className="hover:underline"><span className="md:hidden">OXFORD · </span>{phone}</a><span className="hidden md:inline">·&emsp; 162 BANBURY ROAD, OXFORD</span></div>
      </div>
    </div>
    <div className={`border-b ${isHome ? 'border-[#dae4ec]' : 'border-gold'}`}>
      <div className={`${wrap} flex min-h-[72px] min-w-0 items-center justify-between gap-2 sm:gap-3 lg:min-h-[78px] lg:gap-5 xl:min-h-[111px]`}>
        <Wordmark />
        <nav aria-label="Main navigation" className="hidden items-center gap-4 lg:flex xl:gap-7">
          {pages.map(([to, label]) => <a key={to} href={href(to)} aria-current={route === to || route.startsWith(`${to}/`) ? 'page' : undefined} className="flex min-h-11 items-center whitespace-nowrap font-inter-medium text-[12px] font-medium hover:underline aria-[current=page]:underline underline-offset-4">{label}</a>)}
        </nav>
       <div className="hidden lg:block">
  <ButtonLink pill className="min-w-[170px] font-inter-medium font-medium xl:min-w-[246px]" />
</div>

<a
  href={href(bookPath)}
  className="ml-auto inline-flex min-h-10 shrink-0 items-center justify-center rounded-full bg-navy px-4 text-[11px] font-bold uppercase text-white lg:hidden"
>
  <span className="sm:hidden">Book</span>
  <span className="hidden sm:inline">Book an appointment</span>
</a>
        <button ref={menuButton} type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} className="grid size-11 shrink-0 place-items-center rounded-lg border border-edge text-[22px] lg:hidden" onClick={() => setOpen(!open)}>
          <span aria-hidden style={{ fontFamily: "'Inter:Regular', 'Noto Sans Math:Regular', 'Noto Sans Symbols2:Regular', 'Noto Sans Symbols:Regular', 'Noto Sans:Regular', sans-serif" }}>{open ? '×' : '☰'}</span>
        </button>
      </div>
      {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className={`${wrap} grid grid-cols-2 gap-x-4 border-t border-edge pb-4 lg:hidden`} onKeyDown={event => { if (event.key === 'Escape') { setOpen(false); menuButton.current?.focus() } }}>
        {[['/', 'Home'], ...pages].map(([to, label]) => <a key={to} href={href(to)} onClick={() => setOpen(false)} aria-current={route === to ? 'page' : undefined} className="flex min-h-11 items-center text-sm aria-[current=page]:underline">{label}</a>)}
        <a href={href(bookPath)} onClick={() => setOpen(false)} className={`${action} col-span-2 mt-2 rounded-full`}>Book an appointment</a>
      </nav>}
    </div>
  </header>
}

function Footer() {
  return <footer className="border border-gold bg-navy text-white">
    <div className={`${wrap} grid gap-4 py-7 md:grid-cols-[.8fr_1.2fr] md:gap-10 md:py-8`}>
      <div>
        <div className="mb-4 h-[3px] w-[52px] bg-gold" />
        <a href={href('/')} className="font-heading text-[26px] leading-tight font-semibold uppercase">{clinic}</a>
        <address className="mt-4 not-italic text-[14px] leading-6 text-[#dce7ee]">{address}<br /><a href={tel} className="hover:underline">{phone}</a><br /><a href={emergencyTel} className="hover:underline">Emergency: {urgent}</a></address>
      </div>
      <div className="md:pt-5">
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-3 font-copy-bold text-[12px] font-bold uppercase">
          {[['/', 'Home'], ...pages].map(([to, label]) => <a key={to} href={href(to)} className="inline-flex min-h-11 items-center hover:underline">{label}</a>)}
        </nav>
        <a href={href(bookPath)} className="inline-flex min-h-11 items-center font-copy-bold text-[13px] font-bold uppercase text-[#e5bc77] hover:underline">Book an appointment</a>
        <p className="mt-2 text-[13px] text-[#dce7ee]">© {clinic}</p>
      </div>
    </div>
  </footer>
}

function Eyebrow({ children, inter = false }: { children: ReactNode; inter?: boolean }) {
  return <p className={`text-[13px] uppercase text-bronze ${inter ? 'font-inter-semibold font-semibold' : 'font-copy-bold font-bold'}`}>{children}</p>
}

function SplitSection({ eyebrow, heading, children, className = '' }: { eyebrow: string; heading: ReactNode; children: ReactNode; className?: string }) {
  return <section className={className}>
    <div className={`${wrap} grid gap-5 py-14 md:grid-cols-[1.15fr_1fr] md:gap-14 md:py-[clamp(70px,6vw,90px)]`}>
      <div><Eyebrow inter>{eyebrow}</Eyebrow><h2 className={`${homeHeading} mt-5`}>{heading}</h2></div>
      <div className="md:pt-12">{children}</div>
    </div>
  </section>
}

function Profile({ standalone = false }: { standalone?: boolean }) {
  if (standalone) return <div className="bg-sand">
    <section className="border-b border-edge bg-cream">
      <div className={`${wrap} grid gap-6 py-14 md:grid-cols-[1.1fr_.9fr] md:items-end md:gap-16 md:py-20`}>
        <div>
          <Eyebrow inter>About Oxford Dental Centre</Eyebrow>
          <h1 className={`${homeHeading} mt-6 max-w-[760px]`}>Providing Exceptional Dental Care and Services</h1>
        </div>
        <div className="space-y-4">
          <p className={paragraph}>At Oxford Dental Centre, we are a caring, modern family dental clinic located in the heart of Oxford. Since 2004, we have been providing high-quality dentistry with exceptional continuity of care and service to our local community. We are proud to have built a reputation for excellence, with many new patients choosing us based on personal recommendations.</p>
          <p className={paragraph}>We believe in delivering personalised care, tailoring our services to meet each patient’s unique needs. Our goal is to ensure that everyone receives the highest standard of treatment in a warm, welcoming environment.</p>
        </div>
      </div>
    </section>
    <section className={`${wrap} py-14 md:py-20`}>
      <div className="grid gap-9 md:grid-cols-[.82fr_1.18fr] md:items-start md:gap-16">
        <div className="mx-auto w-full max-w-[430px] md:sticky md:top-8">
          <div className="overflow-hidden rounded-[22px] border border-gold bg-[#e6ecef] shadow-panel">
            <img src={`${import.meta.env.BASE_URL}assets/dr-leonard-bowora.webp`} alt="Dr Leonard Bowora, Principal Dentist at Oxford Dental Centre" className="block aspect-[4/5] w-full object-cover object-center" />
          </div>
          <div className="mt-5 border-l-[3px] border-gold pl-5">
            <p className="font-heading text-[26px] font-semibold">Dr. Leonard Bowora</p>
            <p className="mt-2 text-[13px] leading-6 text-body">Principal Dentist · Dental Surgeon</p>
            <p className="mt-3 text-[13px] leading-6 text-body">MSc (Oral Surgery), BChD, DCR(T), PDD (US), DUI (Implantology) – Lille, France</p>
            <p className="mt-1 text-[13px] leading-6 text-body">Associate Fellow (AAID, USA) · GDC Number 75199</p>
          </div>
        </div>
        <div className="min-w-0">
          <Eyebrow inter>Meet the principal dentist</Eyebrow>
          <h2 className={`${subhead} mt-4`}>Dr. Leonard Bowora</h2>
          <p className="mt-5 text-[15px] font-semibold leading-7 text-navy">Dental surgeon / Implant, Cosmetic &amp; General Dentistry</p>
          <p className={`${paragraph} mt-4`}>With more than 30yrs of experience, Dr. Leonard Bowora is a highly respected Dental surgeon known for his warm approach, meticulous care, and advanced expertise in Oral Surgery, Dental Implants, Cosmetic Dentistry, Endodontics, and Conscious sedation. He believes that every smile is unique – and is dedicated to providing personalised care tailored to each patient’s needs and comfort.</p>

          <div className="mt-10 border-t border-edge pt-8">
            <h3 className="font-heading text-[27px] font-semibold">Skills and Experience</h3>
            <div className="mt-4 space-y-4">
              <p className={paragraph}>Dr Bowora began his healthcare career in 1987, earning a Diploma in Radiotherapy from the College of Radiographers in London. He went on to complete his Dentistry degree in Cape Town in 1994 and moved to the UK in 1998, where he has been committed to delivering high-quality dental care ever since.</p>
              <p className={paragraph}>His passion for excellence is reflected in his extensive training and qualifications. He achieved Certification in dental Implantology from the renowned Hilt Tatum Institute in 2002 and attended a year-long Conscious Sedation programme at the University of Newcastle in 2003. That same year, he graduated Cum Laude with a Postgraduate Diploma in Clinical Dentistry. Continuing to expand his knowledge, he completed a Postgraduate Residency in Dental Implantology at the Medical and Dental University of Lille 2 in France in 2010 and has recently been awarded a Master’s degree in Oral Surgery (MSc).</p>
            </div>
          </div>

          <div className="mt-10 border-t border-edge pt-8">
            <h3 className="font-heading text-[27px] font-semibold">More about Dr Bowora</h3>
            <div className="mt-4 space-y-4">
              <p className={paragraph}>In 2011, Dr Bowora became an Associate Fellow of the prestigious American Academy of Implant Dentistry and is a member of the Alabama Implant Study Group in the USA.</p>
              <p className={paragraph}>His experience extends to managing complex Oral and Maxillofacial cases, including impacted teeth and advanced extractions – often performed under conscious sedation.</p>
              <p className={paragraph}>Outside the clinic, Dr Bowora enjoys spending time outdoors. He is passionate about farming and loves being with his family at their allotment, where he finds joy in naturing both plants and cherished family moments.</p>
            </div>
          </div>
          <ButtonLink className="mt-9" />
        </div>
      </div>
    </section>
  </div>

  return <section className="bg-sand">
    <div className={`${wrap} grid gap-8 py-14 md:grid-cols-[.9fr_1fr] md:items-center md:gap-[12%] md:py-[72px]`}>
      <img
  src={`${import.meta.env.BASE_URL}assets/dr-leonard-bowora.webp`}
  alt="Dr Leonard Bowora, Principal Dentist at Oxford Dental Centre"
  className="order-2 aspect-[4/3] w-full rounded-[18px] object-cover object-center md:order-first md:aspect-[.94] md:w-[88%]"
/>
      <div>
        <Eyebrow inter>Meet your dentist</Eyebrow>
        <h2 className={`${homeHeading} mt-6`}><span className="md:hidden">Dr Leonard Bowora</span><span className="hidden md:inline">Meet Dr Leonard<br />Bowora.</span></h2>
        <p className="mt-5 font-inter-medium text-[16px] font-medium">Principal Dentist · Dental Surgeon</p>
        <p className={`${paragraph} mt-5`}>Dr Bowora brings more than 30 years of experience, with clinical interests spanning oral surgery, dental implants, cosmetic dentistry, endodontics and general dentistry.</p>
        <p className="mt-8 text-[14px]">MSc (Oral Surgery) · BChD · DCR(T) · PDD (US)<br />DUI (Implantology), Lille, France · Associate Fellow, AAID</p>
        <TextLink to="/about" className="mt-3">MEET OUR DENTIST <span aria-hidden>→</span></TextLink>
      </div>
    </div>
  </section>
}
function Home() {
  return <div className="font-inter">
    <section className="bg-cream">
      <div className={`${wrap} grid items-start gap-8 pt-11 pb-7 md:grid-cols-[1.17fr_1fr] md:gap-[2%] md:pt-[clamp(32px,2.8vw,40px)] md:pb-[clamp(42px,4.2vw,60px)]`}>
        <div className="md:pt-[clamp(28px,3.6vw,52px)]">
          <Eyebrow inter>Personalised dental care · Oxford</Eyebrow>
          <h1 className="mt-6 font-display text-[clamp(42px,10vw,48px)] leading-[1] md:mt-8 md:text-[clamp(43px,5.14vw,74px)]">A more thoughtful<br className="hidden xl:block" /> approach to your smile.</h1>
          <p className="mt-7 max-w-[540px] text-[16px] leading-[1.55] text-body md:mt-9 md:text-[20px]">Experienced, personalised dentistry in a welcoming Oxford practice. Clear advice, careful treatment and a team that takes time to listen.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 md:mt-9">
            <ButtonLink pill className="min-w-[220px] justify-start font-inter-medium font-medium xl:min-w-[238px]" />
            <TextLink to={treatmentPath} className="hidden sm:inline-flex">EXPLORE OUR TREATMENTS <span aria-hidden>→</span></TextLink>
          </div>
        </div>
 <img
  src={`${import.meta.env.BASE_URL}assets/dr-leonard-bowora.webp`}
  alt="Dr Leonard Bowora, Principal Dentist at Oxford Dental Centre"
  className="hidden aspect-[560/620] w-full rounded-[24px] object-cover object-center md:block"
/>
        <img
  src={`${import.meta.env.BASE_URL}assets/dr-leonard-bowora.webp`}
  alt="Dr Leonard Bowora, Principal Dentist at Oxford Dental Centre"
  className="aspect-[354/300] w-full rounded-[20px] md:hidden"
 />
      </div>
    </section>
    <div className="bg-navy text-white">
      <div className={`${wrap} py-8 md:hidden`}><p className="font-inter-semibold text-[12px] font-semibold text-[#e5bc77]">PERSONALISED CARE</p><p className="mt-4 font-display text-[22px]">Experienced clinical expertise · Oxford</p></div>
      <div className={`${wrap} hidden min-h-[128px] grid-cols-3 items-center divide-x divide-[#446078] md:grid`}>
        {[['PERSONALISED', 'Care tailored to you'], ['EXPERIENCED', 'Established clinical expertise'], ['IN OXFORD', '162 Banbury Road']].map(([tag, label]) => <div key={tag} className="px-[clamp(22px,4vw,64px)]"><p className="font-inter-semibold text-[12px] font-semibold text-[#e5bc77]">{tag}</p><p className="mt-3 font-display text-[18px]">{label}</p></div>)}
      </div>
    </div>
    <SplitSection eyebrow="Welcome to Oxford Dental Centre" heading={<><span className="md:hidden">Dentistry built around you.</span><span className="hidden md:inline">Dentistry built around<br />you, not the other way around.</span></>} className="bg-sand md:min-h-[400px] xl:min-h-[480px]">
      <p className="max-w-[510px] text-[16px] leading-[1.6] text-body md:text-[18px]">At Oxford Dental Centre, we believe good dentistry begins with listening. We take time to understand your needs, explain your options and help you make informed decisions about your oral health.</p>
      <TextLink to="/about" className="mt-7 md:mt-12">A PERSONAL, CONSIDERED APPROACH <span aria-hidden>→</span></TextLink>
    </SplitSection>
    <section className="bg-sand md:bg-mist">
      <div className={`${wrap} py-14 md:pt-[72px] md:pb-10`}>
        <Eyebrow inter>Our treatments</Eyebrow>
        <h2 className={`${homeHeading} mt-5`}>Thoughtful care for every smile.</h2>
        <p className="mt-3 hidden text-body md:block">Explore the care and treatment options available at our Oxford practice.</p>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-7">
          {featured.map(([index, category, name, description], number) => <a key={name} href={href(serviceHref(treatments[index][0]))} className={`flex flex-col rounded-r-xl border-l-4 border-gold px-5 py-5 hover:shadow-panel md:min-h-[318px] md:rounded-b-[18px] md:rounded-t-none md:border-t-4 md:border-l-0 md:shadow-panel ${number % 2 ? 'bg-white md:bg-[#f5f8fa]' : 'bg-paper'}`}>
            <span className="hidden font-inter-semibold text-[12px] font-semibold text-bronze md:block">0{number + 1}</span>
            <span className="mt-7 hidden font-inter-semibold text-[12px] font-semibold uppercase md:block">{category}</span>
            <h3 className="font-heading text-[20px] leading-none font-semibold uppercase md:mt-6 md:min-h-[48px] md:text-[26px]">{name}</h3>
            <p className="mt-2 text-[14px] leading-snug text-body md:text-[15px]">{description}</p>
            <span className="mt-auto hidden pt-5 font-inter-semibold text-[12px] font-semibold md:block">DISCOVER MORE <span aria-hidden>→</span></span>
          </a>)}
        </div>
        <TextLink to={treatmentPath} className="mt-4">View all treatments <span aria-hidden>→</span></TextLink>
      </div>
    </section>
    <Profile />
    <SplitSection eyebrow="Your first visit" heading={<>Feel informed,<br />comfortable and cared for.</>} className="bg-mist">
      <p className="max-w-[490px] text-[18px] leading-[1.5]">Whether you are new to the practice or returning for care, our team will help you understand what to expect and how to take the next step.</p>
      <TextLink to={visitPath} className="mt-7 rounded-full bg-page px-4">WHAT TO EXPECT AT YOUR FIRST VISIT</TextLink>
    </SplitSection>
    <SplitSection eyebrow="Let's talk about your dental care" heading={<>Your next step starts<br />with a conversation.</>} className="bg-sand">
      <p className="max-w-[480px] text-[17px] text-body">Call our friendly team or get in touch to arrange an appointment.</p>
      <ButtonLink to={tel} pill className="mt-6 min-w-[238px] justify-start">CALL {phone}</ButtonLink>
    </SplitSection>
  </div>
}

function PageHero({ eyebrow, heading, description, image, compact = false, mobileHide = false, children, className = '' }: { eyebrow: ReactNode; heading: string; description: ReactNode; image?: string; compact?: boolean; mobileHide?: boolean; children?: ReactNode; className?: string }) {
  return <section className={`bg-[#f5f0e7] ${className}`}>
    <div className={`${wrap} grid items-center gap-8 py-12 md:grid-cols-[minmax(0,1fr)_25%] md:gap-[7%] ${compact ? 'md:min-h-[360px] md:py-14' : 'md:min-h-[470px] md:py-[72px]'}`}>
      <div><Eyebrow>{eyebrow}</Eyebrow><h1 className={`${title} mt-6 md:mt-9`}>{heading}</h1><p className={`max-w-[810px] text-[16px] leading-[1.32] text-body md:text-[20px] ${compact ? 'mt-6 md:mt-9' : 'mt-8 md:mt-[66px]'}`}>{description}</p>{children}</div>
      {image && <Photo image={image} className={`${mobileHide ? 'hidden md:block' : ''} aspect-[31/25] w-full rounded-[18px]`} />}
    </div>
  </section>
}

function Treatments() {
  return <>
    <PageHero eyebrow={<><span className="md:hidden">Dental treatments</span><span className="hidden md:inline">Dental treatments · Oxford</span></>} heading="Care for every chapter of your smile." description={<>Explore our range of general, restorative and specialist dental treatments.<span className="hidden md:inline"> We will discuss your options and explain what is right for your needs.</span></>} image="01c3602f4ff98d38" mobileHide />
    <section className={`${wrap} pt-6 pb-16 md:pt-0 md:pb-24`}>
      <div className="hidden md:block"><Eyebrow>Our treatments</Eyebrow></div>
      <h2 className={`${subhead} md:mt-5`}><span className="md:hidden">Explore the details</span><span className="hidden md:inline">Comprehensive dental care</span></h2>
      <div className="mt-9 grid gap-5 sm:grid-cols-2 md:mt-24 lg:mt-[clamp(105px,13vw,195px)] lg:grid-cols-3 lg:gap-x-9 lg:gap-y-8">
        {treatments.map(([slug, name, description, image], index) => <article key={slug} className={`${panel} flex min-h-[220px] flex-col p-4 md:min-h-[280px] lg:min-h-[300px] ${index < 6 && index % 2 ? 'bg-[#f0f5f8]' : ''} ${index >= 6 ? 'shadow-none' : ''}`}>
          <Photo image={image} className={`aspect-[3.33] rounded-[12px] border ${index < 6 ? 'border-gold' : 'border-edge'}`} />
          <div className="flex grow flex-col px-2 pt-3.5">
            {index >= 6 && <div className="mb-2 h-[3px] w-[46px] bg-gold" />}
            <h3 className="font-heading text-[25px] leading-[1.05] font-semibold lg:text-[28px]"><a href={href(serviceHref(slug))} className="hover:underline">{name}</a></h3>
            <p className="mt-2 text-[15px] leading-snug text-body">{description}</p>
            <div className="mt-auto pt-3"><ButtonLink to={serviceHref(slug)} pill className="px-3" >Discover more {index < 6 && <span aria-hidden>→</span>}</ButtonLink></div>
          </div>
        </article>)}
      </div>
      <ButtonLink className="mt-10 min-w-[220px] justify-start md:min-w-[270px]" />
      <p className="mt-5 text-[14px] text-body"><span className="md:hidden">{clinic} · {address}</span><span className="hidden md:inline">IMAGE PLACEHOLDER — use approved practice photography</span></p>
    </section>
  </>
}

const generalIntro = 'Tooth-coloured fillings restore damaged teeth while keeping your smile looking natural. At Oxford Dental Centre, modern filling materials blend with the shade of your teeth, so your dental work is discreet and your smile remains confident.'

function Detail({ treatment }: { treatment: typeof treatments[number] }) {
  const [slug, name, copy, image] = treatment
  const general = slug === 'general-dentistry'
  return <>
    <PageHero eyebrow={`${clinic} · ${name}`} heading={name} description={general ? generalIntro : copy} image={image} compact>
      <nav aria-label="Breadcrumb" className="mt-6 flex flex-wrap items-center gap-2 font-inter-medium text-[12px] font-medium uppercase md:mt-10"><a className="inline-flex min-h-11 items-center hover:underline" href={href('/')}>Home</a><span>/</span><a className="inline-flex min-h-11 items-center hover:underline" href={href(treatmentPath)}>Treatments</a><span>/</span><span aria-current="page">{name}</span></nav>
    </PageHero>
    <div className={`${wrap} space-y-8 py-12 md:space-y-12 md:py-[68px]`}>
      <article className={`${panel} grid gap-6 p-6 md:min-h-[210px] md:grid-cols-[22%_1fr] md:items-center md:gap-9 md:px-7`}>
        <Photo image={image} className="aspect-[2] rounded-[14px]" />
        <div><h2 className="font-heading text-[30px] leading-tight font-semibold">{general ? 'Tooth-coloured fillings' : name}</h2><p className="mt-2 text-[15px] leading-[1.4] text-[#364751]">{general ? 'Unlike traditional grey amalgam fillings, tooth-coloured materials blend seamlessly with natural teeth. They are designed to restore the tooth’s appearance and function while preserving a natural-looking smile. Our team uses modern techniques and takes care to keep you comfortable throughout treatment.' : copy}</p></div>
      </article>
      <article className={`${panel} min-h-[175px] bg-[#f0f5f8] p-7 md:min-h-[220px]`}>
        <GoldLine /><h2 className="font-heading text-[30px] leading-tight font-semibold">{general ? 'Comfortable, personalised general care' : 'Personalised dental care'}</h2>
        <p className="mt-2 max-w-[1100px] text-[15px] leading-[1.4] text-[#364751]">{general ? 'We aim to provide natural-looking results in a relaxed atmosphere. Treatment is planned to restore the tooth without compromising your bite. Our focus is on helping you smile, laugh and live confidently, with care tailored to your needs. Your dentist will explain the options and answer your questions before treatment.' : 'Your dentist will explain the options and answer your questions before treatment. Book a consultation to discuss what might be right for you.'}</p>
      </article>
      <div className="rounded-[18px] border border-gold bg-navy px-8 py-6 text-white shadow-panel"><h2 className="font-heading text-[25px] font-semibold">Ready to discuss {name.toLowerCase()}?</h2><a href={href(`${bookPath}?type=${slug}`)} className="inline-flex min-h-11 items-center font-copy-bold text-[14px] font-bold text-[#e5bc77] hover:underline">Book a consultation and let our team talk you through your options.</a></div>
    </div>
  </>
}

function GoldLine() {
  return <div className="mb-5 h-1 w-16 rounded-full bg-gold" />
}

function Information({ page }: { page: 'emergencies' | 'fees' | 'first-visit' }) {
  const emergency = page === 'emergencies'
  const feePage = page === 'fees'
  const hero = emergency
    ? ['Urgent dental care · Oxford', 'Dental Emergencies', 'Prompt, compassionate emergency dental care. If you have sudden tooth pain, swelling, trauma or a dental infection, call us immediately on 01865 493372 or 07985 716665. We aim to see emergency cases on the same day.', '43854e7357dac4bd']
    : feePage
      ? ['Transparent dental fees', 'Clear fees. Thoughtful care.', 'Our listed fees provide a guide to the cost of selected treatments. Please contact the practice for further information.', 'd065a49ebb6df695']
      : ['Your first visit', 'A welcoming first step.', 'We want your first visit to Oxford Dental Centre to feel comfortable, clear and unhurried.', '06247139c6b98bfe']
  return <>
    <PageHero eyebrow={hero[0]} heading={hero[1]} description={hero[2]} image={hero[3]} />
    <section className={`${wrap} pt-14 pb-18 md:pt-[70px] md:pb-[clamp(90px,10vw,147px)]`}>
      <Eyebrow>{emergency ? 'When you need us' : feePage ? 'Practice fees' : 'What to expect'}</Eyebrow>
      <h2 className={`${subhead} mt-5`}>{emergency ? 'Emergency care when it matters' : feePage ? 'Treatment fees' : 'Your first appointment'}</h2>
      {!feePage && <p className="mt-8 max-w-[1100px] text-[18px] leading-[1.35] text-[#242722] md:mt-12">{emergency ? 'Our experienced team aims to provide fast, effective relief and help you understand the next steps. Please phone the practice as soon as possible so we can advise you.' : 'We believe exceptional dentistry begins with listening. Our independent Oxford practice brings clinical expertise and thoughtful technology together in a space designed around you.'}</p>}
      {feePage ? <dl className="mt-10 grid max-w-[1180px] gap-4 sm:grid-cols-2 md:mt-[110px] md:gap-x-14 md:gap-y-7">
        {fees.map(([name, price]) => <div key={name} className="grid min-h-[80px] grid-cols-[1fr_auto] items-center gap-2 rounded-2xl border border-edge bg-mist px-4 sm:grid-cols-[1fr_32%] md:px-6"><dt className="font-copy-medium text-[17px] font-medium md:text-[19px]">{name}</dt><dd className="font-copy-bold text-[17px] font-bold text-bronze md:text-[19px]">{price}</dd></div>)}
      </dl> : emergency ? <div className="mt-10 grid max-w-[1160px] gap-6 md:mt-14 md:grid-cols-2 md:gap-10">
        <article className={`${panel} min-h-[230px] p-7`}><GoldLine /><h3 className="font-heading text-[24px] font-semibold">Common dental emergencies</h3><p className={`${paragraph} mt-6`}>Toothache and dental abscesses · Broken or chipped teeth · Lost fillings or crowns · Gum swelling or bleeding · Painful wisdom teeth · Damaged or exposed implants · Broken or loose dentures.</p></article>
        <article className={`${panel} min-h-[230px] bg-[#f0f5f8] p-7`}><GoldLine /><h3 className="font-heading text-[24px] font-semibold">Call us for urgent help</h3><p className={`${paragraph} mt-6`}>Practice: <a href={tel} className="underline">01865 493372</a><br />Emergency mobile: <a href={emergencyTel} className="underline">07985 716665</a><br />We aim to see emergency cases on the same day. Call first so our team can advise you.</p></article>
      </div> : <div className="mt-10 grid max-w-[1160px] gap-6 sm:grid-cols-3 md:mt-[76px] md:gap-7">
        {[
          ['Unhurried appointments', 'Time to talk through your concerns and priorities.', 'ed951e4d69c6eb9c'],
          ['Clear, honest advice', 'Understand your options and what happens next.', 'e1d3012804556d85'],
          ['Thoughtful modern care', 'A considered approach to your dental health.', 'f3f121d499e08c11'],
        ].map(([name, copy, image], index) => <article key={name} className={`${panel} overflow-hidden md:min-h-[260px] ${index === 1 ? 'bg-[#f0f5f8]' : ''}`}><Photo image={image} className="aspect-[4.35] rounded-[14px]" /><div className="p-6"><h3 className="font-heading text-[28px] leading-none font-semibold">{name}</h3><p className={`${paragraph} mt-5`}>{copy}</p></div></article>)}
      </div>}
      <ButtonLink to={emergency ? tel : bookPath} className={`min-w-[220px] justify-start md:min-w-[270px] ${page === 'first-visit' ? 'mt-10' : 'mt-12 md:mt-16'}`}>{emergency ? 'Call the practice: 01865 493372' : 'Book an appointment'}</ButtonLink>
    </section>
  </>
}

function Appointment({ initialType }: { initialType: string }) {
  const [confirmed, setConfirmed] = useState<{ type: string; date: string; time: string } | null>(null)
  const success = useRef<HTMLHeadingElement>(null)
  const today = new Date()
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  const options = [['consultation', 'New patient consultation'], ['check-up', 'Routine check-up'], ['hygiene', 'Hygiene appointment'], ...treatments.map(([value, label]) => [value, label]), ['other', 'Other enquiry']]

  useEffect(() => { if (confirmed) success.current?.focus() }, [confirmed])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const date = new Date(`${String(data.get('date'))}T12:00:00`)
    setConfirmed({
      type: options.find(([value]) => value === data.get('type'))?.[1] ?? 'Appointment',
      date: date.toLocaleDateString('en-GB', { dateStyle: 'long' }),
      time: String(data.get('time')),
    })
  }

  return <>
    <PageHero eyebrow={<><span className="md:hidden">Appointments</span><span className="hidden md:inline">Appointments · Oxford Dental Centre</span></>} heading="Let’s arrange your visit." description={<><span className="md:hidden">Request an appointment and our team will contact you to discuss a suitable time.</span><span className="hidden md:inline">Request an appointment with our team. Share a few details and we will contact you to discuss a suitable time.</span></>} image="50027047db7a8594" compact mobileHide className="bg-[#e9f1f5] [&>div]:md:min-h-[340px]" />
    <section className={`${wrap} pt-9 pb-14 md:pt-[60px] md:pb-[76px]`}>
      <div className="grid items-start gap-7 lg:grid-cols-[2.22fr_1fr] lg:gap-12">
        <div className="rounded-[20px] border border-edge bg-white p-5 sm:p-8 md:p-10">
          {confirmed ? <div>
            <h2 ref={success} tabIndex={-1} className={subhead}>Demo request complete</h2>
            <p className={`${paragraph} mt-4`}>You tried the appointment request flow. Nothing was sent or stored, and no appointment was booked.</p>
            <dl className="mt-5 space-y-2 rounded-xl bg-mist p-4 text-sm"><div><dt className="font-copy-bold font-bold">Appointment type</dt><dd>{confirmed.type}</dd></div><div><dt className="font-copy-bold font-bold">Preferred date and time</dt><dd>{confirmed.date} · {confirmed.time}</dd></div></dl>
            <button className={`${action} mt-6 rounded-lg`} onClick={() => setConfirmed(null)}>Try another request</button>
          </div> : <>
            <h2 className="font-heading text-[34px] leading-tight font-semibold">Appointment request</h2>
            <p className={`${paragraph} mt-4 hidden md:block`}>Please complete the details below. Fields are kept simple so the practice can contact you about your request.</p>
            <form className="mt-6 grid gap-x-7 gap-y-5 sm:grid-cols-2 md:mt-10" onSubmit={submit}>
              <Field label="Full name"><input className={fieldStyle} name="name" autoComplete="name" placeholder="Your name" required /></Field>
              <Field label="Telephone number"><input className={fieldStyle} type="tel" name="telephone" autoComplete="tel" placeholder="Your contact number" required /></Field>
              <Field label="Email address" wide><input className={fieldStyle} type="email" name="email" autoComplete="email" placeholder="Your email address" required /></Field>
              <Field label="Appointment type"><select className={fieldStyle} name="type" required defaultValue={initialType}><option value="" disabled>Select appointment type</option>{options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></Field>
              <Field label="Preferred date"><input className={fieldStyle} type="date" name="date" min={minDate} required /></Field>
              <Field label="Preferred time"><select className={fieldStyle} name="time" defaultValue="" required><option value="" disabled>Choose a suitable time</option><option>Morning</option><option>Afternoon</option><option>No preference</option></select></Field>
              <Field label="Additional details (optional)" wide><textarea className={`${fieldStyle} min-h-[116px] resize-y`} name="details" placeholder="Anything you would like the team to know" /></Field>
              <div className="sm:col-span-2"><button type="submit" className={`${action} mt-3 w-full rounded-[9px] border border-gold sm:w-auto`}>Send appointment request</button><p className={`${paragraph} mt-5 text-[14px]`}>Demo only. Use sample details: this form does not send or store your information.</p></div>
            </form>
          </>}
        </div>
        <aside className="grid gap-6">
          <Photo image="50027047db7a8594" className="aspect-[3/1] rounded-[10px] md:hidden" />
          <div className="hidden min-h-[225px] rounded-[18px] bg-[#103451] p-8 text-white md:block lg:min-h-[350px]">
            <h2 className="font-heading text-[30px] font-semibold">What happens next?</h2><p className="mt-6 text-[16px] leading-[1.35]">In a live site, the team would review your request and contact you to arrange an appointment. This demo doesn’t send a request or confirm an appointment.</p>
          </div>
          <div className="rounded-[18px] md:border md:border-edge md:bg-[#fceee6] md:p-8"><h2 className="font-heading text-[27px] font-semibold">Need urgent dental help?</h2><p className="mt-3 text-[15px] text-[#364751]">Please do not use this form for a dental emergency. Call the practice on <a href={emergencyTel} className="underline">{urgent}</a>.</p><a href={tel} className="mt-3 inline-flex min-h-11 items-center font-copy-bold text-[14px] font-bold hover:underline">General enquiries: {phone}</a></div>
        </aside>
      </div>
      <p className="mt-11 text-[14px] text-body md:mt-14">{clinic} · {address}</p>
    </section>
  </>
}

function Field({ label, children, wide }: { label: string; children: ReactNode; wide?: boolean }) {
  return <label className={`block min-w-0 font-copy-medium text-[14px] font-medium ${wide ? 'sm:col-span-2' : ''}`}>{label}{children}</label>
}

function Contact() {
  return <>
    <PageHero eyebrow={clinic} heading="Your next step starts with a conversation." description="Call our friendly team or get in touch to arrange an appointment." compact />
    <section className={`${wrap} py-14`}><div className={`${panel} max-w-[670px] p-7`}><GoldLine /><h2 className={subhead}>Contact the practice</h2><address className="mt-4 not-italic text-body">{address}<br /><a className={textAction} href={tel}>{phone}</a><br /><a className={`${textAction} break-all`} href="mailto:info@oxforddentalcentre.co.uk">info@oxforddentalcentre.co.uk</a><br /><a href={emergencyTel} className={textAction}>Emergency: {urgent}</a></address><ButtonLink className="mt-4" /></div></section>
  </>
}

function getLocation() {
  const [route, query = ''] = window.location.hash.slice(1).split('?')
  return { route: route || '/', type: new URLSearchParams(query).get('type') || '' }
}

export default function App() {
  const [location, setLocation] = useState(getLocation)
  const main = useRef<HTMLElement>(null)
  const navigated = useRef(false)
  const { route, type } = location
  const service = treatments.find(([slug]) => serviceHref(slug) === route)
  const pageTitle = service?.[1] ?? (route === bookPath ? 'Book an appointment' : pages.find(([to]) => to === route)?.[1])

  useEffect(() => {
    function navigate() { navigated.current = true; setLocation(getLocation()) }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | ${clinic}` : clinic
    if (navigated.current) {
      window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
    }
  }, [route, type, pageTitle])

  // Reveal page sections once as they enter the viewport. Each element is
  // unobserved after its first reveal, so the effect never loops on scroll.
  useEffect(() => {
    const root = main.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    const targets = Array.from(root.querySelectorAll<HTMLElement>(
      'section > div, section > article, section > header, main > div > section > div, main > section > div'
    ))
    const uniqueTargets = [...new Set(targets)].filter((element) => {
      return !element.closest('header, footer') && element.getBoundingClientRect().height > 0
    })

    uniqueTargets.forEach((element, index) => {
      element.classList.add('scroll-reveal')
      element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 75}ms`)
    })

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const element = entry.target as HTMLElement
        element.classList.add('is-visible')
        observer.unobserve(element)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' })

    uniqueTargets.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [route, type])

  let content: ReactNode
  if (service) content = <Detail treatment={service} />
  else if (route === treatmentPath) content = <Treatments />
  else if (route === bookPath) content = <Appointment initialType={type} />
  else if (route === '/emergencies' || route === '/fees' || route === visitPath) content = <Information page={route.slice(1) as 'emergencies' | 'fees' | 'first-visit'} />
  else if (route === '/about') content = <Profile standalone />
  else if (route === '/contact') content = <Contact />
  else content = <Home />

  return <div className="flex min-h-dvh flex-col">
    <SiteHeader key={route} route={route} />
    <main key={`${route}:${type}`} ref={main} tabIndex={-1} className={`grow outline-none ${navigated.current ? `animate-dissolve ${route === '/' ? '[animation-duration:200ms]' : ''}` : ''}`}>{content}</main>
    <Footer />
  </div>
}
