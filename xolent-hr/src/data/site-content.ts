export const nav = [
  { label: 'Ways to work', href: '#ways-to-work' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  eyebrow: 'REMOTE TALENT FROM INDIA',
  title: 'Hear your next hire before you meet them.',
  paragraph:
    'Pre-screened remote specialists from India for engineering, marketing and digital roles, for teams in Europe, the UK, Australia and beyond. Each profile comes with a recorded call on their thinking and role fit.',
  packTitle: 'Your screening pack',
  pack: ['Candidate profile (PDF)', 'Recorded screening call', 'Notes against your job description'],
};

export const trust = [
  { icon: 'star', text: '11+ years in recruitment' },
  { icon: 'check', text: 'Every candidate screened on video' },
  { icon: 'dot', text: 'Optional managed payroll' },
] as const;

export const comparison = {
  title: 'A CV tells you where someone has been. A recorded call tells you how they think.',
  usuallyLabel: 'USUALLY',
  usually: ['A stack of CVs to sort through', 'Interview time spent on the basics', 'Hiring in India feels complicated'],
  withTitle: 'With Xolent HR',
  with: ['A short list we stand behind', 'You meet candidates you’ve already heard', 'Hire directly, or let us employ and pay them'],
};

export const steps = [
  { n: 1, title: 'You share the role', body: 'Job description, stack, working hours and start date.' },
  { n: 2, title: 'We source and brief candidates', body: 'Candidates read your brief and confirm interest and expectations before we speak.' },
  { n: 3, title: 'We screen on video', body: 'A structured call against your brief, recorded with the candidate’s consent.' },
  { n: 4, title: 'You review and hire', body: 'You get the profile, the recording and fit notes, and choose who to interview.' },
];

export const setup = {
  title: 'Choose the setup that fits you',
  subtitle: 'The same screening, whichever you pick.',
  options: [
    { title: 'Direct hire', body: 'We find and screen the candidate. You interview, choose and contract them yourself.' },
    { title: 'Managed talent', body: 'We find and screen the candidate, then employ and pay them in India and handle payroll and compliance. You direct the daily work.' },
  ],
  cta: 'Ask which suits you',
};

export const founder = {
  eyebrow: 'MEET THE FOUNDER',
  title: 'The person who screens your candidates',
  body: 'Hi, I’m [FOUNDER NAME]. I screen the candidates for each position I source, so you deal with the person doing the screening. I’ve spent 11+ years in recruitment, many of them in tech hiring. If a role isn’t one I can fill well, I’ll tell you on our first call.',
  linkLabel: 'Connect on LinkedIn',
  linkHref: '#', // TODO: [LINKEDIN URL] was a placeholder in the original
};

export const contact = {
  eyebrow: 'CONTACT',
  title: 'Tell us about your role',
  intro: 'Share a few details and we’ll reply within 24 hours on working days.',
  details: ['[EMAIL]', '[PHONE]', '[ADDRESS]', 'LinkedIn: [LINKEDIN URL]'],
  note: 'Looking for remote roles? We hire across tech, marketing and digital functions. Email your CV or LinkedIn profile to hello@example.com and we’ll reach out when a role fits.',
};

export const footer = {
  company: 'Xolent HR India Pvt. Ltd.',
  address: '[ADDRESS]',
  email: '[EMAIL]',
  phone: '[PHONE]',
  links: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Impressum', href: '#' },
  ],
  candidatesLabel: 'For candidates:',
  candidatesEmail: 'hello@example.com',
  copyright: '© 2026 Xolent HR India Pvt. Ltd.',
};
