// All portfolio content lives here. Edit this file to update the site;
// components only read from it.

// Official logos, taken from each organisation's own website.
import astech from '../assets/images/logos/astechware.png';
import mslm from '../assets/images/logos/mslm.svg';
import mslmWordmark from '../assets/images/logos/mslm-wordmark.svg';
import oppz from '../assets/images/logos/oppz.svg';
import oppzWordmark from '../assets/images/logos/oppz-wordmark.svg';
// The FAST-NUCES seal, from its Wikipedia page.
import fast from '../assets/images/logos/fast-nuces.png';
import instaLogo from '../assets/images/logos/instashowing.png';
import instaWordmark from '../assets/images/logos/instashowing-wordmark.png';
import ipinfoWordmark from '../assets/images/logos/ipinfo-wordmark.svg';
import revcloud from '../assets/images/logos/revcloud.png';
import revcloudWordmark from '../assets/images/logos/revcloud-wordmark.png';
// Alyson and Tavilo marks come from the product repos (Palisade web, alyson-time-doctor).
import alyson from '../assets/images/logos/alyson.svg';
import homelightWordmark from '../assets/images/logos/homelight-wordmark.png';
import tavilo from '../assets/images/logos/tavilo.svg';

import dc from '../assets/images/deepcrowd.png';
import de1 from '../assets/images/de1.png';
import de2 from '../assets/images/de2.png';
import model from '../assets/images/model.png';
import uniformity from '../assets/images/uniformity.png';
import dmd from '../assets/images/dmd.png';
import web from '../assets/images/web.png';
import ip from '../assets/images/ipinfo.png';
import rd1 from '../assets/images/rd1.png';
import rd2 from '../assets/images/rd2.png';
import rd3 from '../assets/images/rd3.png';
import rd4 from '../assets/images/rd4.png';
import rd5 from '../assets/images/rd5.png';
import rd6 from '../assets/images/rd6.png';
import crmslogo from '../assets/images/crmslogo.svg';
import crmsIcon from '../assets/images/crms_icon.png';
import insta from '../assets/images/insta.png';
import insta1 from '../assets/images/insta1.png';
import insta2 from '../assets/images/insta2.png';
import insta3 from '../assets/images/insta3.png';
import insta4 from '../assets/images/insta4.png';
import mercuriicon from '../assets/images/mercurilogo.png';
import mercuri from '../assets/images/mercuri.png';
import mercuri1 from '../assets/images/mercuri1.png';
import mercuri2 from '../assets/images/mercuri2.png';
import mercuri3 from '../assets/images/mercuri3.png';
import desire from '../assets/images/desire.png';
import desire1 from '../assets/images/desire1.png';
import desire2 from '../assets/images/desire2.png';
import desire3 from '../assets/images/desire3.png';
import zent from '../assets/images/zentrato.png';
import rms from '../assets/images/rms.png';

// Tracks drive the colour system: the site's palette drifts with the career.
export const TRACKS = {
  fullstack: { label: 'Full-Stack', color: 'var(--c-fullstack)' },
  data: { label: 'Data', color: 'var(--c-data)' },
  ai: { label: 'AI / ML', color: 'var(--c-ai)' },
};

export const profile = {
  name: 'Ameer Hamza',
  handle: 'ameer.hamza',
  title: 'AI & Data Product Engineer',
  yearsExperience: 5,
  careerStart: '2021-01-01',
  location: 'Lahore, Pakistan',
  email: 'ameer.hamza.nu@gmail.com',
  resume:
    'https://www.dropbox.com/scl/fi/lhsox8trcpfy0sc2e8ofn/ameer_hamza_resume.pdf?rlkey=bwm2dffcjxjfdw1z9dn18ausp&st=p5zym1zs&dl=0',
  socials: [
    { label: 'GitHub', href: 'https://github.com/ItzAmeerHamza', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/contact-ameer-hamza/', icon: 'linkedin' },
    { label: 'X / Twitter', href: 'https://twitter.com/Am33rHam2a', icon: 'twitter' },
    { label: 'Instagram', href: 'https://www.instagram.com/am33r_ham2a/', icon: 'instagram' },
  ],
};

// The career pipeline. Each entry renders as one window, styled after a
// computing era (`ui`): bios → mac (1-bit) → dos → win95 → neural → prompt.
// `level` entries count as level-ups and drive the pixel scene.
export const pipeline = [
  {
    id: 'trigger',
    // Leads into the next stop: why I moved, and what I carried forward.
    bridge: { text: "In 2021, while still studying, I started working as a developer.", carry: { from: "Algorithms & rabbit holes", to: "Debugging through long threads" } },
    short: 'FAST-NUCES',
    gain: ['Data structures', 'Algorithms', 'ML & computer vision'],
    kind: 'trigger',
    ui: 'bios',
    period: '2019 — 2023',
    title: 'BS Computer Science',
    org: 'FAST-NUCES',
    orgUrl: 'https://www.nu.edu.pk/',
    logo: fast,
    wordmark: fast, // the circular seal, without the FAST text
    track: 'fullstack',
    // Shown as BIOS "modules detected": favourite courses.
    modules: [
      'Data Structures',
      'Design & Analysis of Algorithms',
      'Artificial Intelligence in the Modern Era',
      'Applied Machine Learning',
      'Data Science',
      'Fundamentals of Computer Vision',
    ],
    // Shown as BIOS "boot device priority": where the self-study happened.
    bootOrder: ['Lecture halls', 'MIT OpenCourseWare', 'Stanford Online', 'Rabbit holes, all the way down'],
    chapter: { num: 'I', title: 'Chasing Rabbit Holes' },
    epigraph: 'while (curious) { dig_deeper(); }',
    story: `I always enjoyed the major programming courses
along with the deep theoretical ones.

While studying at FAST,
I didn't just pass these courses;
I started chasing deep rabbit holes
all the way down to their bottom.
I researched individual topics on my own,
watching lectures on the same topics
from MIT OpenCourseWare, Stanford Online and more.
That is how I tried to outshine myself.

Then, in different projects,
I tried to implement what I had learned.`,
  },
  {
    id: 'lvl1',
    // Leads into the next stop: why I moved, and what I carried forward.
    bridge: { text: "Alongside the job, I kept implementing what I learned, in projects.", carry: { from: "ML coursework", to: "Computer-vision research" } },
    short: "A'sTechware",
    gain: ['Ruby on Rails', 'REST APIs', 'Testing'],
    kind: 'level',
    ui: 'mac',
    level: 1,
    stage: 'Full-Stack Foundations',
    unlock: 'Full-Stack Developer',
    period: '2021 — 2023',
    duration: '2 years',
    title: 'Associate Software Engineer',
    org: "A'sTechware",
    orgUrl: 'https://www.linkedin.com/company/astechware/',
    logo: astech,
    location: 'Lahore, Pakistan',
    track: 'fullstack',
    chapter: { num: 'II', title: 'Long Stack Overflow Threads' },
    epigraph: 'loop { break if bug.fixed?; debug! }  # never lose hope',
    // Shown as a classic Mac alert box.
    eraNote: "It's 2021. There is no AI to write code for us.",
    // Told in first person, as stanzas. A blank line starts a new stanza.
    story: `I started working as a developer
at a company named A'sTechware, back in 2021.
At that time, there was no AI to write code for us.
We developers used to submerge ourselves
in long Stack Overflow threads and GitHub issues.

I learned the basics of development
and started fixing issues in existing projects.
I learned HTTP methods, REST APIs, CRUD operations,
software architectures, and so on.

Then, while working at A'sTechware, I owned a project
and created lots of modules
for a real-estate product named Instashowing.`,
    ownedProject: { name: 'Instashowing', url: 'https://instashowing.com/', blurb: 'real-estate showing platform', logo: instaLogo, wordmark: instaWordmark },
    shipped: [
      'Managing property documents',
      'Onboarding new MLS properties',
      'Real-time messaging',
      'Browser-to-browser calls between agents and users',
    ],
    farewell: `It was fun working there,
but then I had to leave in search of greener pastures.
The learning was good, the earning was so-so,
but I was okay with the compromise.`,
    learned: [
      'Never lose hope in debugging :)',
      'Clean code is more important than writing long essays of code',
      'Convention over configuration',
      'Prove your code with test cases and mathematical expressions',
      'Syntax is cheap, logic is precious',
    ],
    // A light "Get Info" panel. Edit or remove freely.
    meters: [
      ['Learning', 0.95, 'rich'],
      ['Pay', 0.5, 'a fair trade'],
    ],
    stack: ['Ruby on Rails', 'React', 'PostgreSQL', 'RSpec', 'Heroku', 'jQuery', 'SCSS'],
  },
  {
    id: 'branch-ml',
    // Leads into the next stop: why I moved, and what I carried forward.
    bridge: { text: "June 2023: I graduated. LLMs were lighting their rockets, so I followed AI and data.", carry: { from: "SaaS, MVC & CRUD", to: "Data applications" } },
    short: 'CV research',
    gain: ['PyTorch', 'OpenCV', 'Deep learning'],
    kind: 'branch',
    ui: 'dos',
    stage: 'Side quest',
    period: '2021 — 2023',
    title: 'Computer Vision Research',
    org: 'University projects',
    track: 'ai',
    summary:
      'University projects where I implemented what I had learned: crowd-behaviour analysis with deep learning (DeepCrowd), malaria-cell detection, and pedestrian classification. This branch later merged back into the main path.',
    stack: ['PyTorch', 'OpenCV', 'scikit-learn', 'PyQt'],
  },
  {
    id: 'lvl2',
    // Leads into the next stop: why I moved, and what I carried forward.
    bridge: { text: "By the end of 2024, data systems were a familiar road. At the start of 2025, a new industry: AI.", carry: { from: "ETL, warehouses & access control", to: "The data layer of oppz.ai" } },
    short: 'Mslm · IPinfo',
    gain: ['ETL', 'Airflow', 'BigQuery'],
    kind: 'level',
    ui: 'win95',
    level: 2,
    stage: 'Into the Data Frontier',
    unlock: 'Data Engineer',
    period: 'Jun 2023 — 2024',
    title: 'Software Engineer · Data',
    org: 'Mslm',
    orgUrl: 'https://mslm.io/',
    logo: mslm,
    wordmark: mslmWordmark,
    location: 'Lahore, Pakistan',
    track: 'data',
    chapter: { num: 'III', title: 'Uncharted Territory' },
    epigraph: 'SELECT insight FROM chaos WHERE curiosity > fear;',
    // Shown as a Windows 95 system dialog.
    eraNote: "It's 2023. LLMs are just starting their rocket journey.",
    // Shown in a Notepad window, first person. A blank line starts a new stanza.
    story: `I graduated in June 2023.
By then, LLMs were just starting their rocket journey,
and AI and data were changing the dynamics of the industry.
I picked up the trend:
instead of joining conventional web development,
I joined a data company.

This was the time I saw new peaks.
I knew the old way of creating SaaS apps,
where MVC architecture and building CRUD modules
were all you needed to know to build an app.
Add third-party integrations to the app,
create microservices,
and that's even elite software engineering.
But data applications were uncharted territory for me.

At Mslm, I learned how apps can be powered by big data workflows,
why data is the new oil,
and how analysts can use the data tables I curated
to turn data into useful insights for the business.
I added new words and skills to my tech thesaurus.`,
    client: { name: 'IPinfo', url: 'https://ipinfo.io/', wordmark: ipinfoWordmark, blurb: 'A client of my employer, Mslm. Serving over 40 billion API requests a month.' },
    shipped: [
      'My initial assignments were writing VPN scrapers.',
      'Then, onboarding data into warehouses using ETL (ELT was not our use case).',
      'Created Airflow orchestration.',
      'Built Retool dashboards for displaying my analysis of the data.',
      'Performed data analysis on the VPN privacy dataset using Google BigQuery, to assign relevant providers to different VM buckets based on churn rate and IP differences.',
    ],
    alsoShipped: [
      'Developed an application for WhatsApp campaign management using the WhatsApp Business API, for marketing and utility-based campaigns via different message templates. Added B2B functionality for working as a Business Service Provider (BSP) and Tech Provider.',
    ],
    farewell: `2024 was a fruitful year for me.
By the end of 2024,
the unfamiliar territory of data systems
was becoming a familiar road to me.

Until then, I was solving problems myself
and was not using ChatGPT to code for me.
I was enough by then.`,
    learned: [
      'How big data platforms work, and why data warehouses exist',
      'MySQL or PostgreSQL is not the only way of storing data',
      'Access control is important not only for features, but also for data access across an organization',
      'Businesses can harness data using cloud tools and simple Python/shell scripts',
      'How powerful SQL and distributed programming are for building resilient systems',
    ],
    // From the user, plus core data-engineering practice implied by the work
    // (marked "inferred" below). Remove anything that doesn't fit.
    stack: [
      'Python', 'Shell', 'SQL', 'Google BigQuery', 'GCP', 'AWS', 'EC2', 'Step Functions', 'Kubernetes', 'Airflow', 'Retool',
      // inferred:
      'ETL pipelines', 'Data warehousing', 'Data modeling', 'Web scraping', 'Partitioning & clustering', 'GCS / S3', 'IAM & data access', 'Docker', 'Data quality checks',
    ],
  },
  {
    id: 'lvl3',
    // Leads into the next stop: why I moved, and what I carried forward.
    bridge: { text: "Oppz was built, and its GTM phase had started. I joined RevCloud.", carry: { from: "Client automations & OWASP", to: "n8n automations & SOC 2" } },
    short: 'Oppz AI',
    gain: ['LLMs', 'Embeddings', 'MCP'],
    kind: 'level',
    ui: 'neural',
    level: 3,
    stage: 'AI-Native Development',
    unlock: 'AI Automation Engineer',
    period: '2025',
    title: 'Full Stack Engineer · AI',
    org: 'Oppz AI',
    orgUrl: 'https://www.oppz.ai/',
    parent: { name: 'InfiniteGoose', url: 'https://infinitegoose.com/' },
    logo: oppz,
    wordmark: oppzWordmark,
    location: 'Lahore, Pakistan',
    track: 'ai',
    merge: 'branch-ml',
    chapter: { num: 'IV', title: 'AI-Native' },
    epigraph: 'const output = await copilot.suggest(); me.review(output);',
    // Shown as the "system" message in the AI chat window.
    eraNote: "It's 2025. LLMs are getting better and better at code, and AI agents like Copilot and Cursor are on the rise.",
    // Streamed token by token as the model's answer. A blank line starts a new stanza.
    story: `At the start of 2025, I joined a new product team.
It was the small team behind oppz.ai, at InfiniteGoose,
building an AI platform for AI automations.
A new chapter for me, and a new industry.

While I was working at Oppz,
the tech industry was taking a sharp turn,
and the AI revolution had already started.
LLMs were getting better and better at code,
and on top of that, AI agents like Copilot and Cursor were on the rise.
This was the beginning of AI-native development for me.
Terms like 10x productivity, AI-native development
and AI-assisted development were being coined,
and I was part of this transition.

As a mid-level engineer,
I already had exposure to development and teamwork.
I used that exposure and those skills to boost my productivity.
My past experience paid off here.

But my new learnings were AI systems and automations.

At oppz.ai, I didn't only build an automation platform;
I also built several automations for clients.
This gave me exposure to working with clients,
solving their problems,
and helping them reduce their drudgery.`,
    farewell: `Oppz.ai was built,
and the GTM phase for the product had started.
Not much technical assistance was required anymore,
so I joined RevCloud.`,
    // What I built, shown as a list in the chat window.
    shipped: [
      'Chat-based applications',
      'Vector embeddings',
      'Automated bots',
      'LLM integrations',
      'The data layer of oppz.ai',
      'A data layer for in-house LLMs',
      'An AI-powered no-code automation platform: drag-and-drop nodes with dynamic branching',
      'The orchestration core: cron, interval and event triggers on Celery task queues',
    ],
    // Features, rendered as the model's tool calls.
    calls: [
      ['semantic_analysis', 'AI semantic analysis'],
      ['extract_from_documents', 'AI extracting information from documents'],
      ['google_onboarding', 'Google API integrations for onboarding Gmail, Drive, Docs and Sheets'],
      ['mcp_auto_reply', 'Discord / Slack MCP integration for automated replies'],
      ['owasp_certify', 'OWASP certification for the app, so clients can smoothly connect their accounts'],
      ['client_automations', 'Several automations for clients, helping them reduce their drudgery'],
      ['build_reports', 'Reports on Retool and Looker Studio'],
    ],
    learned: [
      'AI systems and automations',
      'AWS',
      'CI/CD',
      'Product development, from ideation to live',
      'Team learning',
      'Compliance & security',
      'Working with clients and solving their problems',
    ],
    stack: [
      'Python', 'FastAPI', 'LLMs', 'LangChain', 'Vector embeddings', 'MCP', 'Celery', 'AWS', 'CI/CD',
      'Google APIs', 'Slack / Discord APIs', 'OAuth2', 'OWASP', 'Retool', 'Looker Studio', 'React', 'PostgreSQL', 'Copilot', 'Cursor',
    ],
  },
  {
    id: 'lvl4',
    // Leads into the next stop: why I moved, and what I carried forward.
    bridge: { text: "Inside RevCloud, a new problem: Time Doctor, expensive and a SOC compliance risk.", carry: { from: "Lakehouse & SOC 2", to: "All data stays home" } },
    short: 'RevCloud · alyson.ai',
    gain: ['Lakehouse', 'Iceberg', 'Event-driven'],
    kind: 'level',
    ui: 'lakehouse',
    level: 4,
    stage: 'Enterprise Data Platforms',
    unlock: 'AI & Data Product Engineer',
    period: 'Present',
    title: 'Product Team · alyson.ai',
    org: 'RevCloud',
    orgUrl: 'https://www.revcloud.com/',
    logo: revcloud,
    wordmark: revcloudWordmark,
    product: { name: 'alyson.ai', url: 'https://www.alyson.ai/', mark: alyson, label: 'Alyson', blurb: 'A CDP data platform with 30+ connectors' },
    location: 'Lahore, Pakistan',
    track: 'data',
    chapter: { num: 'V', title: 'Landing Zone to Unified Zone' },
    epigraph: 'CREATE TABLE unified.messages USING iceberg AS SELECT * FROM landing.sms_events;',
    // Shown as the notebook's banner. A callback to Chapter III.
    eraNote: 'Back at Mslm, ELT was not our use case. At alyson.ai, the whole data layer is ELT.',
    story: `After Oppz, I joined the product team behind alyson.ai at RevCloud.
Alyson.ai is a data platform, a CDP tool
built for customers to onboard their data from different platforms,
and then use it for different purposes
by performing transformations on their onboarded data.

The platform provides 30+ connectors to onboard or offload data.
The data layer uses a lakehouse architecture for ELT,
and a medallion architecture to move data
from the landing zone to the unified zone.
The unified layers are responsible for serving data
to clients and analysts.`,
    // The medallion flow drawn in the window.
    flow: [
      ['Connectors', '30+ · SMS · email'],
      ['Landing zone', 'raw data'],
      ['Unified zone', 'Iceberg tables'],
      ['Analysts', 'and clients'],
    ],
    shipped: [
      'Data onboarding pipelines that bring data from different SMS and email sending platforms into the lakehouse',
      'Iceberg unified tables that map the data coming from the pipelines and present it to downstream stakeholders',
      'SOC 2 compliance for the product',
      'New features and state-machine orchestrations',
    ],
    client: {
      name: 'HomeLight',
      url: 'https://www.homelight.com/',
      wordmark: homelightWordmark,
      blurb: 'A lead buyer client',
      work: [
        'n8n automations',
        'Integrated its data into the platform using event-driven pipelines',
      ],
    },
    learned: [
      'Lakehouse architecture for ELT',
      'Medallion architecture: from the landing zone to the unified zone',
      'Serving unified data to clients and analysts',
      'SOC 2 compliance',
    ],
    stack: [
      'AWS lakehouse', 'S3', 'AWS Glue', 'Apache Iceberg', 'Hive', 'Athena', 'EventBridge', 'Kinesis', 'Firehose',
      'Lambda', 'EC2', 'State machines', 'GCP', 'BigQuery', 'Docker', 'Airflow', 'Python', 'SQL',
      'ELT', 'Medallion architecture', 'Event-driven pipelines', 'n8n', 'SOC 2',
    ],
  },
  {
    id: 'tavilo',
    // Leads into the next stop: why I moved, and what I carried forward.
    bridge: { text: "Every chapter was built on the last. The next one starts with a message.", carry: null },
    short: 'Tavilo.ai',
    gain: ['Electron', 'Serverless', 'RAG & agents'],
    kind: 'launch',
    ui: 'tavilo',
    stage: 'Shipped at RevCloud',
    period: 'Present',
    title: 'Tavilo.ai',
    org: 'RevCloud',
    orgUrl: 'https://www.revcloud.com/',
    url: 'https://tavilo.ai/',
    logo: tavilo,
    role: 'Solely led the development',
    track: 'ai',
    chapter: { num: 'VI', title: 'All Data Stays Home' },
    epigraph: 'vibe_code(app="electron") && design(architecture="serverless", by="me")',
    story: `Then I also created an internal tool for RevCloud named Tavilo.ai.
RevCloud is a company of multiple teams
working remotely, in different time zones:
affiliate teams, channel teams, dev teams, data teams,
and the product team, which I am part of.

They were using third-party software, Time Doctor,
for team management and time tracking.
This was also a risk for SOC compliance,
because screenshots were being sent to Time Doctor.
And slowly, it was becoming an expensive solution.
So we decided to replace it with an in-house solution
and integrate AI into it.
All data stays home, with better access.

So I vibe coded an Electron app
and designed the serverless architecture for the platform on my own.
All data stays in our AWS lakehouse, and AI is able to access it.
An AI layer analyses employees' data,
and not only analyses it,
but also helps our employees improve their productivity.
I also added a personalized AI assistant to the app,
to help employees schedule their meetings
and spend their time productively.

This was just the beginning.
Then we also integrated GitHub, Google Chat, Google Docs, email and Jira,
so both managers and employees can manage their work, and everything else,
through a single app instead of jumping from app to app.
I solely led the development of this project
and added all the cool features to it.`,
    // Why it replaced the third-party tool.
    swap: {
      from: 'Time Doctor',
      rows: [
        ['Screenshots sent to a third party', 'All data stays in our AWS lakehouse'],
        ['A risk for SOC compliance', 'Data stays home, with better access'],
        ['Slowly becoming expensive', 'In-house, with AI built in'],
      ],
    },
    // The serverless architecture, drawn as a flow.
    arch: [
      ['Electron app', 'desktop'],
      ['API Gateway', 'Lambda · serverless'],
      ['AWS lakehouse', 'S3 · Glue · Athena'],
      ['AI layer', 'LLMs · RAG · agents'],
    ],
    features: [
      ['bi-graph-up-arrow', 'AI analysis of employee data', 'Not only analysing it, but helping employees improve their productivity'],
      ['bi-stars', 'Personalized AI assistant', 'Helps employees schedule their meetings and spend their time productively'],
      ['bi-grid-1x2', 'One app for everything', 'Managers and employees manage their work in one place instead of jumping from app to app'],
    ],
    integrations: [
      ['github', 'GitHub'],
      ['chat-dots', 'Google Chat'],
      ['file-earmark-text', 'Google Docs'],
      ['envelope', 'Email'],
      ['kanban', 'Jira'],
    ],
    platform:
      "Not only is RevCloud using it; they are making it a platform product and selling it to other companies, so they can replace expensive solutions like Hubstaff and Time Doctor with an open-source platform product with AI-native features.",
    // Grouped so the window can show them as labelled rows.
    stackGroups: [
      ['LLM & Generative AI', ['LLMs', 'Generative AI', 'RAG', 'Embeddings', 'pgvector', 'Vector search', 'AI agents', 'Tool calling', 'Structured outputs (JSON)', 'Prompt engineering', 'LLM evals', 'Vision LLMs (multimodal)', 'MCP servers']],
      ['LLM APIs & frameworks', ['OpenAI API', 'Anthropic API (Claude)', 'DeepSeek API', 'OpenRouter', 'LangChain']],
      ['Languages', ['Python', 'SQL', 'Bash']],
      ['Backend & frontend', ['Electron', 'FastAPI', 'Celery', 'REST APIs', 'OAuth2', 'Webhooks', 'pytest', 'React', 'Twilio', 'Google Ads API']],
      ['Cloud & DevOps', ['AWS Lambda', 'API Gateway', 'EventBridge', 'Kinesis', 'Firehose', 'Glue', 'Athena', 'S3', 'SageMaker', 'CloudTrail', 'CloudWatch', 'Serverless architecture', 'GCP', 'Docker', 'GitHub Actions', 'Git']],
    ],
    stack: ['Electron', 'Serverless', 'AWS', 'LLMs', 'RAG', 'AI agents', 'MCP'],
  },
  {
    id: 'next',
    kind: 'next',
    ui: 'prompt',
    stage: 'Next Milestone',
    period: 'Next',
    title: "What's next?",
    org: 'Open to the next challenge',
    track: 'ai',
    summary:
      'Web apps, data platforms, AI automations and a lakehouse later, I build AI & data products end to end. The next chapter is waiting for input.',
    stack: ['AI & data products', 'Lakehouse', 'LLMs', 'Automations', 'Python', 'Cloud'],
  },
];

// Projects. `side: true` keeps a project out of the main disk box; it is
// listed under "side projects" instead.
export const projects = [
  {
    title: 'Tavilo.ai',
    track: 'ai',
    blurb: 'An AI-native, open-source alternative to Time Doctor and Hubstaff. I solely led it: an Electron app on a serverless AWS architecture, with an AI layer, a personalized assistant, and GitHub, Google Chat, Docs, email and Jira integrations. All data stays home.',
    images: [tavilo],
    tech: ['Electron', 'Lambda', 'RAG · pgvector', 'AI agents', 'MCP'],
    url: 'https://tavilo.ai/',
  },
  {
    title: 'Alyson.ai',
    track: 'data',
    blurb: 'A CDP data platform with 30+ connectors and a medallion lakehouse. I wrote onboarding pipelines for SMS and email platforms, built Iceberg unified tables, worked on SOC 2 compliance, and built n8n automations and event-driven pipelines for HomeLight.',
    images: [alyson],
    tech: ['AWS Glue', 'Iceberg', 'Kinesis', 'EventBridge', 'Lambda', 'Athena'],
    url: 'https://www.alyson.ai/',
  },
  {
    title: 'Oppz AI',
    track: 'ai',
    blurb: 'An AI platform for AI automations, built at InfiniteGoose. I built chat-based apps, vector embeddings, automated bots, LLM integrations and the data layer, plus semantic analysis, document extraction, Google and Slack/Discord MCP integrations, and OWASP certification.',
    images: [oppzWordmark],
    tech: ['FastAPI', 'LLMs', 'Embeddings', 'MCP', 'AWS'],
    url: 'https://www.oppz.ai/',
  },
  {
    title: 'IPinfo.io',
    track: 'data',
    blurb: 'An IP intelligence API serving 40B+ requests/month. I worked on VPN-detection data: BigQuery analysis, scrapers and churn reporting.',
    images: [ipinfoWordmark, ip, rd1, rd2, rd3, rd4, rd5, rd6],
    tech: ['BigQuery', 'GCP', 'Python', 'Bash', 'Retool'],
    url: 'https://ipinfo.io/',
  },
  {
    title: 'DeepCrowd',
    track: 'ai',
    blurb: 'Computer-vision crowd-behaviour analysis: anomaly detection and crowd-density estimation with deep learning.',
    images: [dc, model, de1, de2, uniformity],
    tech: ['PyTorch', 'OpenCV', 'PyQt'],
  },
  {
    title: 'Campaign Management System',
    track: 'data',
    blurb: 'A platform for running email and WhatsApp marketing campaigns on the WhatsApp Business API, with BSP / Tech Provider B2B features.',
    images: [crmslogo, crmsIcon],
    tech: ['TypeScript', 'PostgreSQL', 'WhatsApp API'],
  },
  {
    title: 'Deep Malaria Detection',
    track: 'ai',
    blurb: 'Detects and classifies malaria-infected cells in microscopic blood-smear images.',
    images: [dmd],
    tech: ['PyTorch', 'OpenCV'],
  },
  {
    title: 'Instashowing',
    track: 'fullstack',
    blurb: 'A showing platform for 15,000+ real-estate agents, teams, brokers and MLSs. I owned modules for property documents, MLS onboarding, real-time messaging and browser-to-browser calls.',
    images: [instaWordmark, insta, insta1, insta2, insta3, insta4],
    tech: ['Rails', 'SCSS', 'PostgreSQL', 'Heroku'],
    url: 'https://instashowing.com/',
  },
  {
    title: 'Mercuri Admin Portal',
    track: 'fullstack',
    blurb: 'An admin portal for a platform that connects athletes with top coaches and trainers for online training.',
    images: [mercuriicon, mercuri, mercuri1, mercuri2, mercuri3],
    tech: ['React', 'TypeScript', 'Swagger'],
  },
  {
    title: 'Pedestrian Classification',
    side: true, // kept, but not in the main disk box
    track: 'ai',
    blurb: 'Classifies pedestrians into multiple classes using feature fusion and SVMs.',
    images: [web],
    tech: ['Python', 'OpenCV', 'scikit-learn'],
  },
  {
    title: 'DesireDev',
    track: 'fullstack',
    blurb: 'A matrimonial app that matches people by shared traits.',
    images: [desire, desire1, desire2, desire3],
    tech: ['Rails', 'SCSS', 'PostgreSQL'],
  },
  {
    title: 'Zentratoo',
    side: true, // kept, but not in the main disk box
    track: 'fullstack',
    blurb: 'An online marketplace for daily commodities in the German market.',
    images: [zent],
    tech: ['Rails', 'SCSS', 'PostgreSQL'],
  },
  {
    title: 'Ewagers',
    side: true, // kept, but not in the main disk box
    track: 'fullstack',
    blurb: 'A skill-based esports wagering platform.',
    images: [web],
    tech: ['Rails', 'RSpec'],
  },
  {
    title: 'Railway Management System',
    side: true, // kept, but not in the main disk box
    track: 'fullstack',
    blurb: 'Automated the daily operations of Pakistan Railways.',
    images: [rms],
    tech: ['SQL Server'],
  },
];

// Skills as a transformer attention map: each skill (query) attends over the
// places it was used (keys). Weights are 0–1; tweak them to taste.
export const contexts = [
  { id: 'trigger', label: 'FAST', year: "'19" },
  { id: 'lvl1', label: "A'sTech", year: "'21" },
  { id: 'branch-ml', label: 'Research', year: "'21" },
  { id: 'lvl2', label: 'Mslm', year: "'23" },
  { id: 'lvl3', label: 'Oppz', year: "'25" },
  { id: 'lvl4', label: 'RevCloud', year: 'now' },
];

export const skills = [
  { name: 'Ruby on Rails', track: 'fullstack', w: [0.2, 1, 0, 0, 0, 0] },
  { name: 'React / TypeScript', track: 'fullstack', w: [0.3, 0.7, 0, 0.4, 0.6, 0.8] },
  { name: 'Electron / Desktop', track: 'fullstack', w: [0, 0, 0, 0, 0, 1] },
  { name: 'PostgreSQL / MySQL', track: 'fullstack', w: [0.5, 0.8, 0, 0.6, 0.6, 0.6] },
  { name: 'C / C++', track: 'fullstack', w: [1, 0, 0.2, 0, 0, 0] },
  { name: 'Python', track: 'data', w: [0.8, 0, 1, 0.9, 1, 1] },
  { name: 'SQL / Data modeling', track: 'data', w: [0.3, 0.3, 0, 1, 0.4, 1] },
  { name: 'Lakehouse · Iceberg · Hive', track: 'data', w: [0, 0, 0, 0.2, 0, 1] },
  { name: 'ELT / Medallion', track: 'data', w: [0, 0, 0, 0.2, 0, 1] },
  { name: 'AWS Glue · S3 · Athena', track: 'data', w: [0, 0, 0, 0.3, 0.3, 1] },
  { name: 'Kinesis · Firehose · EventBridge', track: 'data', w: [0, 0, 0, 0, 0.2, 1] },
  { name: 'Lambda · API Gateway', track: 'data', w: [0, 0, 0, 0.3, 0.4, 1] },
  { name: 'CloudWatch · CloudTrail', track: 'data', w: [0, 0, 0, 0.2, 0.3, 1] },
  { name: 'EC2 · State machines', track: 'data', w: [0, 0, 0, 0.7, 0.5, 1] },
  { name: 'BigQuery / GCP', track: 'data', w: [0, 0, 0, 1, 0.2, 0.7] },
  { name: 'Airflow / ETL', track: 'data', w: [0, 0, 0, 1, 0.3, 0.5] },
  { name: 'Docker / Kubernetes', track: 'data', w: [0, 0, 0, 0.5, 0.4, 0.6] },
  { name: 'Shell / Scraping', track: 'data', w: [0.2, 0, 0, 1, 0.2, 0.2] },
  { name: 'Reporting · Retool · Looker Studio', track: 'data', w: [0, 0, 0, 0.8, 0.9, 0.2] },
  { name: 'PyTorch / OpenCV', track: 'ai', w: [0.6, 0, 1, 0, 0, 0] },
  { name: 'FastAPI / Celery', track: 'ai', w: [0, 0, 0, 0, 1, 0.4] },
  { name: 'LangChain / LLMs', track: 'ai', w: [0, 0, 0, 0, 1, 0.8] },
  { name: 'OpenAI · Claude · DeepSeek', track: 'ai', w: [0, 0, 0, 0, 0.8, 1] },
  { name: 'RAG · pgvector · Embeddings', track: 'ai', w: [0, 0, 0, 0, 1, 1] },
  { name: 'AI agents · Tool calling', track: 'ai', w: [0, 0, 0, 0, 0.6, 1] },
  { name: 'Prompt eng. · LLM evals', track: 'ai', w: [0, 0, 0, 0, 0.8, 1] },
  { name: 'MCP servers', track: 'ai', w: [0, 0, 0, 0, 1, 1] },
  { name: 'n8n · Make.com · Gumloop', track: 'ai', w: [0, 0, 0, 0, 0.8, 1] },
  { name: 'CI/CD · GitHub Actions', track: 'ai', w: [0, 0.2, 0, 0.3, 0.9, 1] },
  { name: 'Security / SOC 2 · OWASP', track: 'ai', w: [0, 0, 0, 0.4, 1, 1] },
];
