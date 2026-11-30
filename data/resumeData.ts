export interface ResumeRole {
  title: string;
  team?: string;
  teamNote?: string;
  date?: string;
  bullets: string[];
}

export interface ResumeJob {
  org: string;
  location: string;
  roles: ResumeRole[];
}

export interface ResumeProject {
  name: string;
  kind: string;
  date: string;
  href: string;
  linkLabel: string;
  summary: string;
}

export interface ResumeEducation {
  school: string;
  detail?: string;
  location: string;
  credential: string;
  date: string;
}

export interface ResumeActivity {
  org: string;
  location: string;
  role: string;
  date: string;
  bullets: string[];
}

/** Details used only by the print layout, which mirrors the PDF exactly. */
export const printOnly = {
  title: 'Computer Science · Software Engineer',
  phone: '(+91) 9424995580',
  email: 'Pavitra.Behre@gmail.com',
  projects: [
    { kind: 'Android App', loc: 'pavitra.dev' },
    { kind: 'macOS Menu Bar App', loc: 'Open Source' },
  ],
  educationLocation: 'Jabalpur, MP, India - 482003',
};

/** The downloadable PDF is generated from this file by app/resume.pdf/route.tsx. */
export const resumeFile = '/resume.pdf';

export const resume = {
  name: 'Pavitra Behre',
  headline: 'Software Engineer',
  location: 'Bengaluru, Karnataka',
  quote: 'Making a piece of sand to perform whatever tasks I ask it to do is a great power.',
  summary:
    'With 6+ years of experience as a software engineer, I am a highly motivated and results-oriented professional with a strong passion for technology and innovation. I have a proven track record of designing, developing, and implementing complex software solutions at Amazon scale, from Checkout systems that serve customers worldwide to cloud API gateways. I am proficient in a wide range of programming environments and technologies, including Java, Python, Web technologies, and more. I am also a strong problem solver and have the ability to quickly learn new technologies and adapt to new environments.',

  experience: [
    {
      org: 'Amazon Development Centre India',
      location: 'Bengaluru, India',
      roles: [
        {
          title: 'Software Development Engineer 2',
          team: 'Checkout',
          teamNote: 'Customer-facing Checkout Systems',
          date: 'Current',
          bullets: [
            "Own and operate large-scale distributed systems that power Amazon's Checkout experience, with responsibility for reliability, scalability, and latency at massive customer scale.",
            'Designed, developed, and launched an optimistic rendering framework that decouples customer actions from backend processing, significantly improving perceived latency and moving processing to asynchronous flows. This launch contributed $300M+ in recurring revenue for Amazon.',
            'Federated business logic out of the core platform for hundreds of internal customers, converting business-critical code into plugins. This ensures isolation between teams while enabling independent development and deployment.',
            'Lead a two-pizza team, actively mentoring engineers and growing people.',
          ],
        },
        {
          title: 'Software Development Engineer 2',
          team: 'DataPath',
          teamNote: 'API Gateway for On-Demand compute platform',
          bullets: [
            'Led the design, development, and full lifecycle ownership of the Pre-Production Fault Detection System (Canary), encompassing real-time configuration and monitoring capabilities.',
            'Engineered a cross-regional solution to decommission hardware load balancers, migrating the service entirely to AWS Hosted software-defined Network Load Balancers (NLBs). This transition facilitated more efficient and rapid scaling capabilities for the service as needed.',
            'Developed a solution enabling real-time traffic switching between multiple instances of the same edge proxy service, facilitating seamless traffic migration and enhanced control over request routing. Combined with the cross-region solution above, this enables on-demand region-specific traffic routing.',
            'Led regional expansion of a service and product, distributing compute load and optimizing resource utilization, power consumption, and request serving. This enabled segregation of critical and non-critical traffic for dedicated resource allocation.',
            'Designed, developed, and implemented a real-time dynamic configuration system for scalable deployment of file-based configurations. This system enabled high-performance gateway services to reconfigure themselves without service interruption or traffic loss.',
            'Led peak readiness initiatives to ensure service scalability and operational stability during high-volume events such as Prime Day, Black Friday/Cyber Monday, and Prime Big Deal Days, including capacity planning, operational readiness reviews, and on-call preparation.',
          ],
        },
        {
          title: 'Software Development Engineer 2',
          team: 'Metador',
          teamNote: 'Metadata Catalog and Analytics',
          bullets: [
            'Investigated and identified data quality issues within the dataset, implementing proactive quality control measures for continuous monitoring and automated alerting of anomalies.',
            'Designed, developed, and implemented a rule-driven data tagging engine and system for scalable, rule-based dataset tagging. This system provides a foundation for identifying irrelevant dataset entries and noise, enabling customer recommendations.',
            'Developed generative AI-powered chat bots leveraging Retrieval Augmented Generation (RAG) to simplify data access. This enabled non-technical users to generate SQL and derive insights through natural language interaction.',
          ],
        },
      ],
    },
    {
      org: 'Cisco Systems (India) Pvt. Ltd.',
      location: 'Bengaluru, India',
      roles: [
        {
          title: 'Software Engineer',
          team: 'Webex',
          date: 'Jan. 2021 - Sept. 2021',
          bullets: [
            'Designed, developed, and deployed multiple bi-directional gRPC-based media streaming services capable of real-time audio call streaming, forking, and analysis.',
            'Developed an end-to-end infrastructure testing framework for simulation across the Webex Contact Center product.',
            'Developed and contributed to a gRPC-based orchestrator service for real-time audio call processing. This service facilitates insights generation, including transcription, dialogue flow analysis, and chatbot integration, to enable scenario resolution.',
            'Developed a DTMF Testing platform for in-call operation testing.',
          ],
        },
      ],
    },
  ] as ResumeJob[],

  skills: [
    { label: 'Programming Languages', items: 'Java, Python, C, C++, JavaScript, PHP, Swift, ProtoBuf, gRPC' },
    { label: 'Web Technologies', items: 'Laravel, Springboot, Core (HTML, CSS and jQuery), REST' },
    { label: 'Data Technologies', items: 'AWS Glue, Pandas, Spark, Jupyter, ETL, RAG and LLM applications' },
    { label: 'Databases', items: 'Oracle 10g, SQL, MySQL, MongoDB, DynamoDB' },
    { label: 'Networking', items: 'Network Load Balancers, VPC, Data Streaming, Routing' },
    {
      label: 'Platforms and Tools',
      items: 'AWS, Linux, Git, Kafka, Zookeeper, ElasticSearch, Maven, Redis, CDK, Lambda, EC2, API Gateway, ETL',
    },
  ],

  projects: [
    {
      name: 'Engram',
      kind: 'Android app',
      date: 'Nov. 2026',
      href: '/apps#engram',
      linkLabel: 'See it on Apps',
      summary:
        "Built a local-first second brain for Android (7+) that keeps all of a user's notes and data on the phone.",
    },
    {
      name: 'DiskTidy',
      kind: 'macOS menu bar app',
      date: 'Nov. 2026',
      href: '/apps#disktidy',
      linkLabel: 'See it on Apps',
      summary:
        'Built an open-source macOS (15+) menu bar app that shows where disk space went and what is safe to clear.',
    },
  ] as ResumeProject[],

  education: [
    {
      school: 'Gyan Ganga Institute of Technology & Sciences',
      detail: 'RGPV University',
      location: 'Jabalpur, MP, India',
      credential: 'B.Tech. in Computer Science Engineering (CGPA: 8.64)',
      date: '2017 - 2021',
    },
    {
      school: 'Little World School',
      location: 'Jabalpur, MP, India',
      credential: '12th PCM (Percentage: 88%)',
      date: '2004 - 2017',
    },
  ] as ResumeEducation[],

  activities: [
    {
      org: 'Foxogyan (Official Mozilla Campus Club)',
      location: 'GGITS, Jabalpur',
      role: 'Core Member',
      date: 'Jun. 2018 - Present',
      bullets: [
        'Reformed the society focusing on software engineering and building network on and off campus.',
        'Creating awareness for Open Source Software.',
      ],
    },
    {
      org: 'Smart India Hackathon II',
      location: 'India',
      role: 'Finalist',
      date: 'March 2018',
      bullets: [
        'Team Leader & finalist in SIH 2018, developed an application for CSIR, India, allowing users to easily find substitute medicines and drugs nearby.',
        'Placed in Top 10.',
      ],
    },
    {
      org: 'Smart India Hackathon III',
      location: 'India',
      role: 'Finalist',
      date: 'March 2019',
      bullets: [
        'Lead Developer & finalist in SIH 2019, developed a solution for MindTree, focusing on e-commerce activities for farming sector and bringing new reforms in it.',
        'Placed in Top 10.',
      ],
    },
  ] as ResumeActivity[],
};
