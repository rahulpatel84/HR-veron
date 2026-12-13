/**
 * Blog articles. Single source of truth for /blog, /blog/[slug], sitemap and llms.txt.
 *
 * Body text supports **bold** and [links](https://…) inline.
 * `cover.brief` is the preferred photo for each article — swap in a real image by
 * adding `cover.src` (e.g. '/blog/ai-applications.jpg' in /public) and the branded
 * illustration is replaced automatically.
 */

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'steps'; items: { title: string; text: string }[] }
  | { type: 'quote'; text: string }
  | { type: 'callout'; title: string; text: string }
  | { type: 'cta' };

export type CoverIcon = 'heart' | 'sprout' | 'spark' | 'search' | 'megaphone' | 'calendar' | 'pound' | 'chart' | 'inbox' | 'shield';

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO yyyy-mm-dd
  category: 'Employment law' | 'AI & work' | 'Recruitment' | 'Pay & benefits';
  tags: string[];
  readMinutes: number;
  cover: {
    icon: CoverIcon;
    tone: 'olive' | 'sage' | 'mint' | 'forest';
    alt: string;
    /** Preferred photography brief for this article. */
    brief: string;
    src?: string;
  };
  /** Which service the CTA points to. */
  service: string;
  cta: { title: string; body: string };
  sources: { label: string; url: string }[];
  body: Block[];
};

export const author = {
  name: 'Hannah Sanford',
  role: 'Founder & HR Consultant, Small Steps HR',
  bio: 'Hannah has over 8 years of HR experience helping UK startups and SMEs with compliant, practical, people-first HR.',
};

export const posts: Post[] = [
  {
    slug: 'social-media-checks-candidates-belief-discrimination',
    title: 'Googling candidates? The Court of Appeal ruling every hiring manager should read',
    excerpt:
      'An employer withdrew a job offer after finding a candidate’s years-old Facebook posts. The Court of Appeal says that was direct belief discrimination. Here’s how to run online checks safely.',
    date: '2026-12-12',
    category: 'Recruitment',
    tags: ['Recruitment', 'Discrimination', 'Social media', 'Pre-employment checks'],
    readMinutes: 5,
    cover: {
      icon: 'search',
      tone: 'sage',
      alt: 'Hiring manager reviewing a candidate profile on a laptop',
      brief: 'Over-the-shoulder shot of a hiring manager scrolling a candidate profile on a laptop, phone beside it; warm office light, face not visible.',
    },
    service: 'talent-acquisition-recruitment',
    cta: {
      title: 'I can help you with that.',
      body: 'I’ll help you write a fair, documented pre-employment checks process — including when (and whether) to look at social media — so offers are made and withdrawn for the right reasons.',
    },
    sources: [
      { label: 'Burges Salmon — Employment Edit, 10 December 2026 (Ngole v Touchstone Leeds)', url: 'https://www.burges-salmon.com/our-thinking/employment-edit-10-december-2026/' },
    ],
    body: [
      { type: 'p', text: 'Most small businesses I work with do a quick online search before making an offer. It feels like common sense. But a new Court of Appeal decision is a sharp reminder that what you do with what you find can land you in a discrimination claim — even before the person has started work.' },
      { type: 'h2', text: 'What happened' },
      { type: 'p', text: 'In **Ngole v Touchstone Leeds**, a Christian applicant was offered a role as a discharge mental health support worker. The employer then found news coverage of a past dispute about Facebook posts he had made years earlier, expressing the view that same-sex marriage and homosexuality are sins. It withdrew the offer, citing concerns about service users and staff.' },
      { type: 'p', text: 'The Court of Appeal upheld his claim of **direct discrimination because of religion or belief**. His beliefs had significantly influenced the decision, the posts were old and not expressed in provocative or incendiary language, and the employer’s concern for service users was not a defence — direct discrimination can’t be objectively justified.' },
      { type: 'callout', title: 'Why this matters for SMEs', text: 'Job applicants are protected by the Equality Act 2010 from the moment they apply. You don’t need to employ someone for them to bring a discrimination claim against you — and there is no cap on discrimination compensation.' },
      { type: 'h2', text: 'Online checks aren’t banned — but they need a process' },
      { type: 'p', text: 'This isn’t a ruling that you can never act on what someone has said online. Belief cases are highly fact-sensitive, and the way a view is expressed (for example, harassment or threats) can be treated differently from the belief itself. The problem is ad-hoc, gut-feel decisions that nobody can explain afterwards.' },
      { type: 'steps', items: [
        { title: 'Decide if you need it at all', text: 'Is an online check genuinely relevant to the role? For many jobs, references and right-to-work checks are enough.' },
        { title: 'Do it consistently and late', text: 'If you do check, do it for every shortlisted candidate at the same stage — ideally after the interview decision, so it can’t taint the shortlist.' },
        { title: 'Separate belief from behaviour', text: 'Focus on conduct that is directly relevant to the job (e.g. threats, harassment, confidentiality breaches), not on the views themselves.' },
        { title: 'Tell candidates and record it', text: 'Mention checks in your privacy notice, keep a short note of what you looked at and why, and get advice before withdrawing an offer.' },
      ] },
      { type: 'cta' },
      { type: 'h2', text: 'AI screening tools: same risk, faster' },
      { type: 'p', text: 'Some recruitment tools now “enrich” candidate profiles with social media data automatically. If you use one, ask the provider exactly what it pulls in and how it scores people. A tool that quietly downgrades candidates for their online views could repeat this mistake at scale — and you, as the employer, remain responsible.' },
      { type: 'quote', text: 'The question isn’t “did we find something we didn’t like?” It’s “would we be comfortable explaining this decision to a tribunal?”' },
    ],
  },
  {
    slug: 'new-dismissal-protections-pregnant-employees-new-parents',
    title: 'New dismissal protections for pregnant employees and new parents: what small employers need to know',
    excerpt:
      'The government has confirmed a stricter test for dismissing pregnant employees and new parents, from day one of employment. Here’s what changes and how to prepare now.',
    date: '2026-12-11',
    category: 'Employment law',
    tags: ['Employment Rights Act', 'Maternity', 'Family leave', 'Dismissal'],
    readMinutes: 5,
    cover: {
      icon: 'heart',
      tone: 'mint',
      alt: 'Parent working from home with a baby nearby',
      brief: 'Natural-light photo of a parent returning to work — laptop open at a kitchen table, baby toys softly out of focus. Calm, optimistic, not staged.',
    },
    service: 'hr-compliance-legal-consulting',
    cta: {
      title: 'I can help you with that.',
      body: 'I’ll review your family-leave policies, redundancy process and manager guidance so you’re ready for the new protected period — and support you through any difficult decisions sensitively.',
    },
    sources: [
      { label: 'National Law Review / Greenberg Traurig — UK government response on dismissal protections', url: 'https://natlawreview.com/article/uk-government-announces-stronger-protections-against-unfair-dismissal-pregnant' },
      { label: 'Personnel Today — Employment Rights Act 2025: updated timeline', url: 'https://www.personneltoday.com/hr/employment-rights-act-2025-updated-timeline/' },
    ],
    body: [
      { type: 'p', text: 'The government has published its response on strengthening protection against dismissal for pregnant women and new parents. It’s one of the bigger changes coming out of the Employment Rights Act, and it’s currently scheduled for **October 2027**. That sounds a long way off — but the decisions you make about roles, restructures and policies in 2027 will be judged against it.' },
      { type: 'h2', text: 'The new test in plain English' },
      { type: 'p', text: 'The five potentially fair reasons for dismissal stay the same. But during a new **“protected period”**, an employer will have to **objectively justify** any dismissal: show a legitimate business aim, and that dismissing was a proportionate way to achieve it. The burden is on you, the employer.' },
      { type: 'ul', items: [
        '**Day-one right** — it applies regardless of length of service.',
        '**Protected period** — runs through pregnancy and maternity leave and ends **six months after** the leave ends.',
        '**Pregnancy loss before 24 weeks** — protection continues for two weeks afterwards.',
        '**Other parents** — extends to adoption leave, shared parental leave, neonatal care leave and bereaved partner’s paternity leave (for most of these, only where at least six weeks’ continuous leave is taken).',
      ] },
      { type: 'callout', title: 'The key question', text: 'Was there a reasonably viable, less discriminatory alternative to dismissal? Think adjustments, temporary changes to the role, or a suitable alternative job. What’s “reasonable” will depend on your size and resources — the government has said it will publish guidance.' },
      { type: 'h2', text: 'What to do now' },
      { type: 'steps', items: [
        { title: 'Map who would be covered', text: 'Know who is pregnant, on family leave, or within six months of returning. That list will matter for any restructure.' },
        { title: 'Refresh your redundancy process', text: 'Build in a documented step to consider alternatives for anyone in the protected period.' },
        { title: 'Train managers', text: 'Most problems start with an off-hand comment or a rushed decision. Managers need to know what they can and can’t say.' },
        { title: 'Update policies', text: 'Maternity, adoption, shared parental and neonatal leave policies should reference the new protections once in force.' },
      ] },
      { type: 'cta' },
      { type: 'p', text: 'Good employers already treat this period with care. The change is that “we didn’t have a choice” now has to be backed up with evidence. A little preparation now saves a lot of stress later.' },
    ],
  },
  {
    slug: 'ai-entry-level-jobs-talent-pipeline',
    title: 'AI is squeezing entry-level roles. Why cutting juniors could cost you later',
    excerpt:
      'New OECD research says AI-related job cuts are hitting early-career workers hardest. For small businesses, the bigger risk may be the leaders you never develop.',
    date: '2026-12-10',
    category: 'AI & work',
    tags: ['AI', 'Workforce planning', 'Early careers', 'Talent pipeline'],
    readMinutes: 4,
    cover: {
      icon: 'sprout',
      tone: 'olive',
      alt: 'Junior employee being mentored by a senior colleague',
      brief: 'A senior colleague mentoring a young team member at a shared screen; genuine conversation, diverse pair, bright small-office setting.',
    },
    service: 'hr-strategy-consulting',
    cta: {
      title: 'I can help you with that.',
      body: 'I’ll help you design entry-level roles that work alongside AI — with clear progression, realistic training plans and apprenticeships where they make sense.',
    },
    sources: [
      { label: 'OECD — The employment impact of AI', url: 'https://www.oecd.org/en/publications/the-employment-impact-of-ai_2d7de510-en/full-report.html' },
      { label: 'FairPlay Talks — AI-related job cuts hit early-career workers hardest, OECD finds', url: 'https://www.fairplaytalks.com/2026/12/09/ai-related-job-cuts-hit-early-career-workers-hardest-raising-concerns-over-future-talent-pipelines-oecd-finds/' },
      { label: 'QS — Graduate employment and degree value', url: 'https://www.qs.com/insights/graduate-employment-and-degree-value' },
    ],
    body: [
      { type: 'p', text: 'New OECD research, drawing on survey evidence across 14 countries, finds that where AI is linked to job cuts, **early-career workers are being hit hardest**. Separate analysis from QS shows UK employers hiring fewer juniors in roles where AI can do more of the work.' },
      { type: 'p', text: 'It makes short-term sense. If AI can draft the first version of a report, summarise calls or clean up data, why hire someone to do it? But for small businesses, I think there’s a trap here.' },
      { type: 'h2', text: 'The hidden cost: no one to promote' },
      { type: 'p', text: 'Your future team leaders, account managers and specialists are today’s juniors. Entry-level work is how people learn your business, your customers and your standards. Remove it entirely and in three years you’ll be competing with everyone else to hire experienced people from outside — at a premium.' },
      { type: 'callout', title: 'A useful reframe', text: 'Don’t ask “can AI do this junior job?” Ask “what could a junior do if AI handled the repetitive parts?” The answer is often: more customer contact, more learning, and faster progression.' },
      { type: 'h2', text: 'Designing entry-level roles for the AI era' },
      { type: 'steps', items: [
        { title: 'Redesign, don’t delete', text: 'List the tasks in a junior role. Automate the repetitive ones and replace them with supervised, higher-value work.' },
        { title: 'Make learning explicit', text: 'Write a simple 6- or 12-month development plan. Who teaches what, and how do you know they’ve got it?' },
        { title: 'Teach AI judgement', text: 'Juniors need to learn when AI output is wrong. Pair them with someone experienced who checks and explains.' },
        { title: 'Look at apprenticeships', text: 'They combine on-the-job learning with structured training and can be a cost-effective route for SMEs.' },
      ] },
      { type: 'cta' },
      { type: 'p', text: 'One practical point: if you are considering removing roles because of AI, that’s a redundancy situation with all the usual rules — fair selection, consultation and genuine consideration of alternatives. Get it right first time.' },
    ],
  },
  {
    slug: 'ai-skills-gap-upskilling-plan-small-business',
    title: '31% of UK businesses say their team lacks AI skills. A practical upskilling plan for SMEs',
    excerpt:
      'Lloyds is funding 500 AI apprenticeships for small businesses, and its research shows a clear AI skills gap. Here’s a simple, low-cost plan to close it in your team.',
    date: '2026-12-08',
    category: 'AI & work',
    tags: ['AI', 'Training', 'Upskilling', 'Apprenticeships'],
    readMinutes: 5,
    cover: {
      icon: 'spark',
      tone: 'forest',
      alt: 'Small team learning together in a workshop',
      brief: 'A small team of 4–5 in an informal workshop, one person demoing an AI tool on a screen, others taking notes. Energetic, collaborative, real people.',
    },
    service: 'training-development',
    cta: {
      title: 'I can help you with that.',
      body: 'I’ll help you run a quick AI skills check, write a sensible AI-use policy and put together a training plan your team will actually follow.',
    },
    sources: [
      { label: 'Open Data Science — Week in AI Careers, 6 December 2026 (Lloyds AI apprenticeships)', url: 'https://opendatascience.com/week-in-ai-careers-december-6-2026/' },
      { label: 'Staffing Industry Analysts — CIPD AI survey', url: 'https://www.staffingindustry.com/news/global-daily-news/25-of-uk-employers-expect-to-reduce-headcount-because-of-ai' },
    ],
    body: [
      { type: 'p', text: 'Lloyds has announced funding for **500 AI apprenticeships for UK small businesses**. Its research found that **31% of UK businesses say their workforce lacks the AI skills they need**, while **58% plan to increase investment in AI upskilling** over the coming year.' },
      { type: 'p', text: 'That matches what I see. Most small teams are already using AI — often quietly, on personal accounts, with no guidance. The gap usually isn’t enthusiasm. It’s structure.' },
      { type: 'h2', text: 'Start with a policy, not a tool' },
      { type: 'p', text: 'Before you buy anything, agree the ground rules. A one-page AI-use policy should cover which tools are approved, what information must **never** be pasted in (personal data, client confidential information), when a human must check the output, and who to ask if unsure.' },
      { type: 'callout', title: 'Quick win', text: 'Ask your team anonymously: which AI tools do you use, for what, and what would help? You’ll learn more in ten minutes than from any vendor demo.' },
      { type: 'h2', text: 'A 90-day upskilling plan' },
      { type: 'steps', items: [
        { title: 'Weeks 1–2: Baseline', text: 'Run a short skills survey and agree your AI-use policy.' },
        { title: 'Weeks 3–6: Foundations', text: 'One short session for everyone: what AI is good at, where it fails, and data protection basics.' },
        { title: 'Weeks 7–10: Role-specific', text: 'Pick two or three real tasks per team and practise them together. Share prompts that work.' },
        { title: 'Weeks 11–13: Embed', text: 'Nominate an “AI champion”, add AI skills to objectives and check in at one-to-ones.' },
      ] },
      { type: 'cta' },
      { type: 'h2', text: 'Don’t forget the people side' },
      { type: 'p', text: 'Some employees will be excited; others will be worried about their jobs. Be honest about how you intend to use AI, involve people early, and recognise those who learn new skills. Upskilling done well is one of the best retention tools you have.' },
    ],
  },
  {
    slug: 'unfair-dismissal-six-months-january-2027-probation-checklist',
    title: 'Unfair dismissal after six months from 1 January 2027: your probation checklist',
    excerpt:
      'From 1 January 2027 employees gain unfair dismissal rights after six months, not two years — and the compensation cap disappears. Here’s how to get probation right.',
    date: '2026-12-07',
    category: 'Employment law',
    tags: ['Employment Rights Act', 'Unfair dismissal', 'Probation', 'Performance'],
    readMinutes: 6,
    cover: {
      icon: 'calendar',
      tone: 'olive',
      alt: 'Calendar showing January 2027 on a desk',
      brief: 'Clean desk flat-lay: a paper calendar open at January 2027, a pen, a coffee and a printed probation review form. Neutral tones with olive accents.',
    },
    service: 'performance-management-consulting',
    cta: {
      title: 'I can help you with that.',
      body: 'I’ll review your contracts and probation process, set up simple review templates and coach your managers to have confident, fair conversations before the six-month mark.',
    },
    sources: [
      { label: 'Reuters — British employers explore “pre-nups” as unfair dismissal reforms loom', url: 'https://www.reuters.com/legal/government/british-employers-explore-pre-nups-unfair-dismissal-reforms-loom-2026-12-04/' },
      { label: 'Lewis Silkin — What’s in the Employment Rights Act?', url: 'https://www.lewissilkin.com/insights/2026/11/18/whats-in-the-employment-rights-act' },
      { label: 'Burges Salmon — Employment Edit, 10 December 2026', url: 'https://www.burges-salmon.com/our-thinking/employment-edit-10-december-2026/' },
    ],
    body: [
      { type: 'p', text: 'This is the change I’m asked about most. For dismissals from **1 January 2027**, the qualifying period for ordinary unfair dismissal drops from **two years to six months**. At the same time, the cap on the compensatory award — currently the lower of around **£123,500 or 52 weeks’ pay** — is removed.' },
      { type: 'p', text: 'Reuters reports that larger employers are already looking at “pre-nup” style agreements. For small businesses, the answer is simpler: **a probation process that actually works**.' },
      { type: 'h2', text: 'Watch out for the notice-period trap' },
      { type: 'callout', title: 'Before 1 January', text: 'An employee’s statutory minimum notice can be added on to their length of service. Someone dismissed in late December could tip over the six-month mark and gain full protection. If you’re planning a dismissal now, take advice first.' },
      { type: 'h2', text: 'Your probation checklist' },
      { type: 'steps', items: [
        { title: 'Check your contracts', text: 'Make sure probation periods are clearly defined (typically 3–6 months), with the option to extend and shorter notice during probation.' },
        { title: 'Set clear expectations on day one', text: 'Written objectives and standards. People can’t meet expectations they’ve never been told.' },
        { title: 'Hold regular reviews', text: 'Monthly check-ins with brief notes. Raise concerns early, offer support and give a fair chance to improve.' },
        { title: 'Decide before month five', text: 'Diary a formal review well before six months so you’re not making rushed decisions at the deadline.' },
        { title: 'Follow a fair process', text: 'Even within probation, a simple, documented process with a chance to respond is good practice — and it’s your evidence if challenged.' },
      ] },
      { type: 'cta' },
      { type: 'h2', text: 'Remember: tribunal time limits have doubled' },
      { type: 'p', text: 'Since **1 October 2026**, most employment tribunal claims can be brought within **six months** rather than three. Combined with uncapped compensation, it’s more important than ever to keep clear records and handle every exit carefully.' },
      { type: 'p', text: 'None of this means you can’t let someone go if they’re not right for the role. It means doing it with good reasons, good records and good conversations — which is what good management looks like anyway.' },
    ],
  },
  {
    slug: 'supreme-court-whistleblowing-ruling-dismissal-detriment',
    title: 'Supreme Court clarifies whistleblowing claims: what it means for your managers',
    excerpt:
      'The Supreme Court has ruled that a whistleblower’s dismissal must be claimed as unfair dismissal, not as a separate detriment. Here’s why small employers should still take note.',
    date: '2026-12-04',
    category: 'Employment law',
    tags: ['Whistleblowing', 'Supreme Court', 'Managers', 'Policies'],
    readMinutes: 4,
    cover: {
      icon: 'megaphone',
      tone: 'sage',
      alt: 'Employee speaking up in a team meeting',
      brief: 'An employee raising a concern in a small meeting while colleagues listen attentively; candid, respectful atmosphere, soft daylight.',
    },
    service: 'hr-compliance-legal-consulting',
    cta: {
      title: 'I can help you with that.',
      body: 'I’ll write or refresh your whistleblowing policy, train managers on handling concerns, and support you through any investigation fairly and confidentially.',
    },
    sources: [
      { label: 'Lewis Silkin — Supreme Court restores order in a landmark whistleblowing decision', url: 'https://www.lewissilkin.com/insights/2026/12/03/supreme-court-restores-order-in-a-landmark-whistleblowing-decision' },
      { label: 'Burges Salmon — Employment Edit, 10 December 2026', url: 'https://www.burges-salmon.com/our-thinking/employment-edit-10-december-2026/' },
    ],
    body: [
      { type: 'p', text: 'In joined appeals (**Rice v Wicked Vision Ltd** and **Barton Turns Developments Ltd v Treadwell**), the Supreme Court has held that an employee who says they were dismissed for blowing the whistle must bring that as an **unfair dismissal** claim. They can’t also frame the dismissal itself as a separate “detriment”.' },
      { type: 'h2', text: 'Why it matters' },
      { type: 'p', text: 'Detriment claims can be brought against individual co-workers, not just the employer. This ruling means the managers who make dismissal decisions can’t be personally sued for the dismissal itself. They can still face claims for other detriments — for example, being sidelined or treated badly before the dismissal.' },
      { type: 'callout', title: 'What hasn’t changed', text: 'Whistleblowing protection is still a day-one right, and compensation for automatically unfair whistleblowing dismissal is uncapped. Since April 2026, protections also explicitly cover workers who raise concerns about sexual harassment.' },
      { type: 'h2', text: 'Three things to check' },
      { type: 'steps', items: [
        { title: 'Have a clear policy', text: 'A short, plain-English whistleblowing policy that tells people how to raise concerns and promises no retaliation.' },
        { title: 'Train decision-makers', text: 'Managers should know how to recognise a protected disclosure — it’s not always labelled “whistleblowing”.' },
        { title: 'Separate the issues', text: 'If someone who has raised concerns is also facing a performance or conduct process, keep the two clearly separate and well documented.' },
      ] },
      { type: 'cta' },
      { type: 'p', text: 'A culture where people feel safe to speak up is your best early-warning system. The law protects whistleblowers; good HR makes sure you hear the concern before it becomes a claim.' },
    ],
  },
  {
    slug: 'national-living-wage-april-2027-budget-checklist',
    title: 'National Living Wage rises to £13.21 in April 2027: a budgeting checklist for small employers',
    excerpt:
      'The National Living Wage will rise by 50p to £13.21 an hour from 1 April 2027. Here’s how to plan for the increase — and the knock-on costs people often miss.',
    date: '2026-12-02',
    category: 'Pay & benefits',
    tags: ['National Living Wage', 'Pay', 'Budgeting', 'Payroll'],
    readMinutes: 4,
    cover: {
      icon: 'pound',
      tone: 'mint',
      alt: 'Small business owner reviewing payroll costs',
      brief: 'Café or shop owner reviewing a payroll spreadsheet on a tablet behind the counter; authentic small-business setting, warm tones.',
    },
    service: 'employee-benefits-compensation',
    cta: {
      title: 'I can help you with that.',
      body: 'I’ll help you review your pay structure, protect differentials and find benefits that matter to your team — without blowing your budget.',
    },
    sources: [
      { label: 'Lexology — National minimum wage rates will increase by 3.9% from April 2027', url: 'https://www.lexology.com/library/detail.aspx?g=ef113bd8-45cc-4e4a-8d34-c5b8b475f1b0' },
      { label: 'Crossland Solicitors — NMW and NLW rates from April 2027', url: 'https://www.crosslandsolicitors.com/site/media/national-minimum-living-wage-rates-2027' },
    ],
    body: [
      { type: 'p', text: 'Confirmed at the Budget: from **1 April 2027**, the National Living Wage for workers aged 21 and over rises **from £12.71 to £13.21 an hour** — an increase of 50p, or 3.9%. The rate for 18 to 20-year-olds rises **from £10.85 to £11.27**.' },
      { type: 'h2', text: 'What it really costs' },
      { type: 'p', text: 'For a full-time employee on 37.5 hours a week, 50p an hour adds roughly **£975 a year** in basic pay — before employer National Insurance and pension contributions, which rise with it.' },
      { type: 'callout', title: 'The cost people forget', text: 'Pay differentials. If your supervisors earn £13.25 today, they’ll be on almost the same rate as the people they manage. Decide now whether to protect the gap — and budget for it.' },
      { type: 'h2', text: 'Your April 2027 checklist' },
      { type: 'steps', items: [
        { title: 'List everyone affected', text: 'Include anyone who will turn 21 during the year and moves onto the higher rate.' },
        { title: 'Check salaried staff too', text: 'Divide annual pay by actual hours worked. Long hours can push salaried staff below the minimum.' },
        { title: 'Watch deductions', text: 'Uniform costs or deductions from pay can take someone below the minimum wage — a common HMRC finding.' },
        { title: 'Tell your payroll provider', text: 'Confirm the new rates apply from the first pay reference period starting on or after 1 April.' },
        { title: 'Communicate early', text: 'Let your team know what’s changing and when. It’s a good news message — use it.' },
      ] },
      { type: 'cta' },
      { type: 'p', text: 'Also on the horizon: from 1 January 2027, the rules on tips, gratuities and service charges are strengthened. If tips are part of your business, now is a good time to review your tipping policy too.' },
    ],
  },
  {
    slug: 'cipd-ai-headcount-2027-redundancy-done-right',
    title: 'A quarter of UK employers expect AI to cut headcount in 2027. Do it right — or don’t do it yet',
    excerpt:
      'CIPD research shows 25% of UK employers expect AI to reduce headcount next year, yet 40% are still experimenting without a strategy. Here’s a people-first approach.',
    date: '2026-11-25',
    category: 'AI & work',
    tags: ['AI', 'Redundancy', 'Workforce planning', 'Change management'],
    readMinutes: 5,
    cover: {
      icon: 'chart',
      tone: 'forest',
      alt: 'Leadership team planning workforce changes on a whiteboard',
      brief: 'Two or three business leaders planning around a whiteboard with sticky notes and a simple org chart; thoughtful mood, natural light.',
    },
    service: 'hr-strategy-consulting',
    cta: {
      title: 'I can help you with that.',
      body: 'I’ll help you build an AI workforce plan, redesign roles and — if changes are needed — run a fair, compliant consultation process that protects your people and your reputation.',
    },
    sources: [
      { label: 'Staffing Industry Analysts — 25% of UK employers expect to reduce headcount because of AI (CIPD)', url: 'https://www.staffingindustry.com/news/global-daily-news/25-of-uk-employers-expect-to-reduce-headcount-because-of-ai' },
      { label: 'Personnel Today — Employment Rights Act 2025: updated timeline', url: 'https://www.personneltoday.com/hr/employment-rights-act-2025-updated-timeline/' },
    ],
    body: [
      { type: 'p', text: 'A CIPD survey of more than 2,000 senior HR professionals and decision-makers found that **a quarter of UK employers expect to reduce headcount because of AI in 2027**. But the detail is more interesting:' },
      { type: 'ul', items: [
        '**62%** reported improved job performance with AI.',
        '**40%** are still at the ad-hoc stage — experimenting with off-the-shelf tools with no strategy or dedicated resource.',
        'The **17%** who have deeply integrated AI are the **most likely to increase** headcount because of it.',
      ] },
      { type: 'p', text: 'In other words, the businesses getting the most from AI are often growing, not shrinking. Cutting roles before you have a plan risks losing knowledge you’ll need later.' },
      { type: 'h2', text: 'Before you restructure' },
      { type: 'steps', items: [
        { title: 'Prove the savings', text: 'Run a pilot. Measure time saved and quality. Many “AI savings” disappear once you count the checking.' },
        { title: 'Redesign roles first', text: 'Could people move to higher-value work instead? Retraining is usually cheaper than recruiting later.' },
        { title: 'Talk to your team', text: 'Rumours spread fast. Explain what you’re exploring and why, and invite ideas.' },
      ] },
      { type: 'callout', title: 'If roles do go', text: 'AI-driven redundancies follow the same law as any other: a genuine redundancy situation, fair selection criteria, meaningful consultation and consideration of alternative roles. From 1 January 2027, more of your staff will qualify for unfair dismissal protection after just six months.' },
      { type: 'cta' },
      { type: 'h2', text: 'Coming in 2027' },
      { type: 'p', text: 'Under the current timetable, **fire-and-rehire** protections arrive in March 2027, and from April 2027 the law extends blacklisting protections — including a ban on **blacklists drawn up using AI**. The direction is clear: technology decisions are people decisions, and the law is catching up.' },
    ],
  },
  {
    slug: 'ai-generated-job-applications-hiring-real-candidates',
    title: '89% of employers think they’ve rejected real candidates over “AI” applications. How to hire well anyway',
    excerpt:
      'AI-written CVs are flooding inboxes and employers are turning away genuine people. Here’s a simple, fair hiring process for small teams in the AI era.',
    date: '2026-11-21',
    category: 'Recruitment',
    tags: ['Recruitment', 'AI', 'Hiring process', 'Candidate experience'],
    readMinutes: 5,
    cover: {
      icon: 'inbox',
      tone: 'sage',
      alt: 'Recruiter looking through a pile of applications on screen',
      brief: 'A recruiter at a laptop with a long list of applications on screen, a notepad with a short scoring grid beside it; focused, modern workspace.',
    },
    service: 'talent-acquisition-recruitment',
    cta: {
      title: 'I can help you with that.',
      body: 'I’ll help you write clear job adverts, build a simple scoring framework and set up a structured interview process that finds great people — whether they used AI or not.',
    },
    sources: [
      { label: 'Greenhouse — Nearly nine in ten employers believe they’ve turned away real candidates', url: 'https://www.greenhouse.com/uk/newsroom/nearly-nine-in-ten-employers-in-the-uk-and-ireland-believe-theyve-turned-away-real-candidates-as-ai-floods-job-applications' },
      { label: 'Fast Company — Employers are rejecting real candidates', url: 'https://www.fastcompany.com/91651591/employers-are-rejecting-real-candidates-because-they-think-their-applications-are-ai-generated' },
    ],
    body: [
      { type: 'p', text: 'New research from Greenhouse found that **89% of UK and Irish employers believe they’ve turned away real candidates** because their applications looked fake or AI-generated. Meanwhile **87%** have seen applicants try new ways to game screening — from claiming skills they don’t have (55%) to hiding text in CVs aimed at AI reviewers (25%).' },
      { type: 'p', text: 'The result? Most employers (90%) have changed their process, often by adding another interview — in a market where Greenhouse’s benchmark puts the average UK time-to-hire at **56.5 days** already.' },
      { type: 'h2', text: 'Stop trying to spot AI. Start testing for the job.' },
      { type: 'p', text: 'Plenty of good candidates use AI to polish a CV — just as they once used a friend or a template. Trying to guess who “used AI” is unreliable and unfair. A better question is: **can this person do the work?**' },
      { type: 'steps', items: [
        { title: 'Write a sharper advert', text: 'List 4–5 must-have skills and what success looks like in six months. Vague adverts attract vague applications.' },
        { title: 'Add one short, specific question', text: 'Ask something only a real, interested person can answer — about your business or a real scenario.' },
        { title: 'Score against criteria', text: 'Use the same simple scoring grid for every applicant. It’s fairer and faster than gut feel.' },
        { title: 'Use a practical task', text: 'A short, paid or time-boxed exercise reflecting the real job tells you more than any CV.' },
        { title: 'Keep people in charge', text: 'Employers in the survey were clear: only 5% would hand the decision about who advances to an AI agent.' },
      ] },
      { type: 'cta' },
      { type: 'h2', text: 'If you use AI tools to screen' },
      { type: 'callout', title: 'Fairness and data protection', text: 'Make sure a human reviews decisions, test the tool for bias against protected groups, and tell candidates in your privacy notice how AI is used. Data protection law gives people rights around significant decisions made solely by automated means.' },
      { type: 'p', text: 'Small businesses have an advantage here: you can be human. A quick, personal reply and a well-run interview will win you candidates that big, automated processes lose.' },
    ],
  },
  {
    slug: 'sexual-harassment-all-reasonable-steps-third-party-duty',
    title: 'Harassment law has changed: “all reasonable steps” and third parties — a checklist for small teams',
    excerpt:
      'Since 30 October 2026, employers must take all reasonable steps to prevent sexual harassment and must not permit harassment by third parties such as customers. Here’s what to do.',
    date: '2026-11-16',
    category: 'Employment law',
    tags: ['Employment Rights Act', 'Harassment', 'Policies', 'Training'],
    readMinutes: 5,
    cover: {
      icon: 'shield',
      tone: 'olive',
      alt: 'Team training session on workplace respect',
      brief: 'Small, diverse team in a relaxed training session, facilitator at a screen showing “Respect at work”; supportive, inclusive feel.',
    },
    service: 'hr-compliance-legal-consulting',
    cta: {
      title: 'I can help you with that.',
      body: 'I’ll carry out a harassment risk assessment, update your policy, deliver practical training for staff and managers, and support you with any complaint fairly and confidentially.',
    },
    sources: [
      { label: 'Personnel Today — Employment Rights Act 2025: updated timeline', url: 'https://www.personneltoday.com/hr/employment-rights-act-2025-updated-timeline/' },
      { label: 'Lewis Silkin — What’s in the Employment Rights Act?', url: 'https://www.lewissilkin.com/insights/2026/11/18/whats-in-the-employment-rights-act' },
    ],
    body: [
      { type: 'p', text: 'Two important changes from the Employment Rights Act came into force on **30 October 2026**:' },
      { type: 'ul', items: [
        'Employers must take **“all reasonable steps”** to prevent sexual harassment of their employees — a higher bar than the previous “reasonable steps” duty.',
        'Employers must not **permit harassment by third parties**, such as customers, clients and contractors.',
      ] },
      { type: 'p', text: 'The government also has a power to set out specific steps employers must take in future regulations. For hospitality, retail, care and any customer-facing business, the third-party duty is a big deal.' },
      { type: 'h2', text: 'What “all reasonable steps” looks like in a small business' },
      { type: 'steps', items: [
        { title: 'Assess the risk', text: 'Where could harassment happen? Late shifts, lone working, client visits, social events, online chats. Write it down.' },
        { title: 'Update your policy', text: 'Cover third parties explicitly, explain how to report, and make clear there’s no retaliation for speaking up.' },
        { title: 'Train everyone', text: 'Short, practical training for staff — and extra training for managers on handling complaints.' },
        { title: 'Tell customers', text: 'Signage, booking terms or contract clauses that set expectations for clients and contractors.' },
        { title: 'Act and record', text: 'Respond quickly to every concern, keep notes, and review the risk assessment regularly.' },
      ] },
      { type: 'callout', title: 'Why it’s worth getting right', text: 'If an employee succeeds in a sexual harassment claim and you breached the preventative duty, a tribunal can increase compensation by up to 25%. More importantly, prevention protects your people.' },
      { type: 'cta' },
      { type: 'p', text: 'This isn’t about tick-box paperwork. It’s about a team who know what’s expected, feel safe to speak up and trust that you’ll act. That’s the culture most small business owners want anyway — the law now expects you to show it.' },
    ],
  },
];

export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const categories = Array.from(new Set(posts.map((p) => p.category)));
