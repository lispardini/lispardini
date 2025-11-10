import React from 'react';
import { CheckCircle, Clock, FileText, Linkedin, Mail, Phone } from 'lucide-react';

const contactDetails = [
  {
    icon: Mail,
    label: 'lisspardini@gmail.com',
    href: 'mailto:lisspardini@gmail.com',
  },
  {
    icon: Phone,
    label: '+55 41 9 8864 5275',
    href: 'https://wa.me/5541988645275',
  },
  {
    icon: Linkedin,
    label: 'linkedin.com/in/lis-pardini',
    href: 'https://www.linkedin.com/in/lis-pardini',
  },
];

const researchStandards = [
  'Industry data from IBISWorld, Statista, Grand View Research',
  'Government sources (BLS, Census Bureau, USDA, EPA, SBA)',
  'Academic citations where applicable',
  'Market analysis with CAGR projections',
  'Competitive landscape assessment',
  'Compliance with USCIS evidentiary standards',
];

const visaCategories = [
  'EB-2 National Interest Waiver (NIW)',
  'EB-1A Extraordinary Ability',
  'L-1 Intracompany Transferee',
  'E-1 Treaty Trader',
];

const industriesServed =
  'Technology, Healthcare, Manufacturing, Construction, Engineering, Infrastructure, Marketing, IT Services, Food & Beverage, Architecture, Finance, Education, Professional Services, and more.';

const deliveryProcess = [
  {
    icon: Clock,
    text: 'Standard delivery: 7-10 business days (expedited options available)',
  },
  {
    icon: CheckCircle,
    text: '1 revision included',
  },
  {
    icon: FileText,
    text: 'Final delivery in PDF and Word formats',
  },
];

const includedDeliverables = [
  'Executive Summary',
  'Company Description & Background',
  "Petitioner's Qualifications Analysis",
  'Industry & Market Analysis (with citations)',
  'Services/Products Description',
  'Marketing & Sales Strategy',
  'Organizational Structure & Personnel Plan',
  '5-Year Financial Projections',
  'Break-even Analysis & ROI',
  'RIMS II Economic Impact Analysis',
  'For EB-2 NIW: Dhanasar 3-Prong Argument',
  'For L-1: Foreign entity operations analysis',
  'Professional citations & references',
];

const workProcess = [
  {
    title: 'Case Assessment',
    description: 'You send the case study and completed client questionnaire',
  },
  {
    title: 'Template Alignment',
    description: 'Share your model document for format consistency (preferred)',
  },
  {
    title: 'Draft Delivery',
    description: 'Comprehensive business plan delivered within agreed timeframe',
  },
  {
    title: 'Revision & Finalization',
    description: 'One round of revisions included, final files provided in PDF + Word',
  },
];

const businessPlanScope = [
  {
    visaType: 'EB-2 NIW',
    avgPages: '80-120',
    focus: 'National importance, Dhanasar 3-prong analysis, economic impact',
  },
  {
    visaType: 'EB-1A',
    avgPages: '40-70',
    focus: 'Extraordinary ability demonstration, sustained national acclaim',
  },
  {
    visaType: 'L-1',
    avgPages: '50-80',
    focus: 'Foreign entity relationship, specialized knowledge, business viability',
  },
  {
    visaType: 'E-1',
    avgPages: '55-85',
    focus: 'Trade volume documentation, treaty compliance',
  },
];

const sampleProjects = [
  {
    title: 'Marketing Consulting Services',
    subtitle: 'B2B Marketing | Data Center & Cloud Infrastructure',
    visaType: 'EB-2 NIW',
    meta: '📄 102 pages | Comprehensive Dhanasar analysis with RIMS II multipliers',
    excerptTitle: 'Executive Summary Excerpt',
    excerpt: [
      '[Company Name] is a newly formed Florida LLC designed to provide B2B marketing consulting services for data center, cloud infrastructure, and telecommunications companies operating in one of the United States\' fastest-growing technology corridors. The business will address a gap in the market: the scarcity of marketing professionals with deep technical expertise in data center operations, cloud services architecture, and telecom infrastructure who can translate complex technical offerings into clear business value propositions for enterprise clients.',
      'With an initial investment of $30,000, [Company Name] will launch operations focused on digital marketing strategy, brand positioning, event management, and content development customized to the demands of infrastructure-as-a-service providers and connectivity companies. The business model is structured around a three-tier growth strategy that scales operational capacity in alignment with market penetration and revenue generation.',
    ],
    keySections: [
      'Executive Summary',
      'Company Overview',
      'Industry Analysis',
      'Services Description',
      'Marketing Strategy',
      'Personnel Plan',
      '5-Year Financial Projections',
      'Dhanasar 3-Prong Analysis',
    ],
  },
  {
    title: 'Authentic Brazilian Restaurant',
    subtitle: 'Fine Dining | Culinary Excellence | Award-Winning Chef',
    visaType: 'EB-1A',
    meta: '📄 58 pages | Extraordinary ability documentation with economic impact analysis',
    excerptTitle: 'Executive Summary & Services Excerpt',
    excerpt: [
      "[Restaurant Name] will be a registered LLC located in Orlando, Florida, under the leadership of an internationally recognized and multi-awarded Brazilian culinary master with over 31 years of experience. The restaurant will provide Brazilian dining experiences featuring championship-level expertise and internationally recognized culinary innovations, including award-winning signature dishes that have influenced restaurants throughout Brazil.",
      'The petitioner brings extraordinary credentials including four consecutive championship titles, government honors, legislative recognitions, television judging roles spanning six years, and co-founding of a culinary institute that generates $95 million in annual economic impact. The establishment will serve Orlando\'s substantial Brazilian community (60,000+ residents in Orange County), 1.18 million Brazilian tourists visiting Florida annually, and the broader market of 75 million annual visitors seeking authentic cultural dining experiences.',
      'Services will include award-winning Brazilian culinary mastery featuring championship-level moqueca capixaba and internationally recognized signature dishes, cultural leadership through educational programming and cooking demonstrations, premium hospitality and event management leveraging proven expertise with large-scale operations, and economic development initiatives that build upon the petitioner's track record of substantial economic impact generation.',
    ],
    keySections: [
      'Executive Summary',
      'Petitioner Credentials',
      'Market Analysis',
      'Services Description',
      'Economic Impact',
      'Financial Projections',
      'Extraordinary Ability Evidence',
    ],
  },
  {
    title: 'Financial Education Consulting',
    subtitle: 'Corporate Training | Behavioral Finance | Educational Programs',
    visaType: 'L-1',
    meta: '📄 67 pages | Foreign entity relationship analysis with specialized knowledge documentation',
    excerptTitle: "Need for Petitioner's Presence in U.S. Operations",
    excerpt: [
      'The petitioner will serve as General Manager of [U.S. Company], responsible for all executive decisions and strategic coordination between the U.S. branch and its Brazilian parent company. The leadership role will encompass supervision of all operational areas, including financial planning, partnership development, staff management, and adaptation of educational materials.',
      "The petitioner's extensive experience in managing educational projects and direct involvement in developing the company's methodologies make this presence in the U.S. essential. The petitioner possesses in-depth knowledge of the behavioral-financial framework, as well as the pedagogical and technological systems used by the parent company, which are crucial for implementing consistent quality standards abroad.",
      'Responsibilities will include training local staff, coordinating consulting projects, ensuring compliance with both U.S. and Brazilian operational policies, managing business development efforts, identifying institutional partnerships, negotiating contracts, and supervising stakeholder communications. The success of U.S. operations depends directly on the petitioner's ability to replicate and adapt the systems, methodologies, and management models established by the foreign entity, making on-site presence indispensable for operational alignment and organizational efficiency.',
    ],
    keySections: [
      'Executive Summary',
      'Foreign Entity Operations',
      'U.S. Market Analysis',
      'Specialized Knowledge',
      'Personnel Structure',
      'Financial Projections',
      'Business Relationship Documentation',
    ],
  },
];

const testimonials = [
  {
    quote:
      '"The business plan was thorough and well-researched. Lis adapted perfectly to our template requirements and delivered on time. The financial projections were realistic and the national interest argument was particularly strong. We\'ve used it for several EB-2 NIW cases with positive results."',
    author: '— Immigration Attorney, Florida',
  },
  {
    quote:
      '"The business plan is exceptionally well-written and demonstrates a thorough understanding of both the client\'s endeavor and qualifications. The plan successfully captures the information from the questionnaire and presents it coherently. Key strengths include the comprehensive expansion and development plan, excellent explanation of services and how they connect to the petitioner\'s professional experience, and particularly strong industry analysis and marketing plan sections."',
    author: '— Immigration Attorney, Brazil',
  },
  {
    quote:
      '"Quick turnaround without sacrificing quality. The market analysis was particularly strong and helped justify our arguments effectively. Lis has a clear understanding of what immigration cases require and delivers consistently professional work. Would recommend and will use again."',
    author: '— Legal Assistant, Texas',
  },
];

const faqs = [
  {
    question: 'Can you work with tight deadlines?',
    answer: 'Yes. Expedited delivery is available for urgent cases (3-5 business days).',
  },
  {
    question: 'Do you provide sources and citations?',
    answer:
      'Yes. All market data includes proper citations and references from credible sources including government databases, industry research firms, and academic publications.',
  },
  {
    question: 'What if we need changes after the included revision?',
    answer: 'Additional revisions are available at $50 per round.',
  },
  {
    question: "Can you adapt to our firm's specific requirements?",
    answer:
      "Absolutely - it's actually preferred! Working with your existing templates ensures consistency with your firm's standards and expectations. Just send your template and intake form.",
  },
  {
    question: 'What industries do you have experience with?',
    answer:
      'Over 130 business plans across diverse sectors including technology (SaaS, AI/ML, cybersecurity), healthcare (physician practices, medical devices, telemedicine), construction (civil engineering, infrastructure, GC firms), food & beverage (restaurants, food manufacturing), professional services (consulting, architecture, marketing), finance, education, and more.',
  },
];

const contactFooter = [
  {
    label: 'Email',
    value: 'lisspardini@gmail.com',
  },
  {
    label: 'WhatsApp',
    value: '+55 41 9 8864 5275',
  },
];

const Portfolio: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-4xl bg-white shadow-lg">
        <header className="bg-slate-800 p-8 text-white">
          <h1 className="mb-2 text-3xl font-bold">Lis Pardini</h1>
          <p className="text-lg text-slate-300">Immigration Business Plan Specialist</p>
          <p className="mt-4 text-sm text-slate-400">EB-2 NIW | EB-1A | L-1 | E-1</p>
        </header>

        <section className="flex flex-wrap gap-4 border-b border-gray-200 p-6 text-sm">
          {contactDetails.map(({ icon: Icon, label, href }) => (
            <div key={label} className="flex items-center gap-2">
              <Icon className="h-4 w-4 text-slate-600" />
              {href ? (
                <a
                  className="text-blue-600 hover:underline"
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                >
                  {label}
                </a>
              ) : (
                <span>{label}</span>
              )}
            </div>
          ))}
        </section>

        <section className="border-b border-gray-200 p-8">
          <h2 className="mb-4 text-2xl font-bold text-slate-800">Professional Summary</h2>
          <p className="mb-4 leading-relaxed text-gray-700">
            Immigration business plan specialist with 4+ years of experience delivering comprehensive, USCIS-compliant
            documentation for employment-based visa petitions. Proven track record of over 130 business plans across
            diverse industries including technology, healthcare, manufacturing, construction, and professional services.
          </p>
          <p className="leading-relaxed text-gray-700">
            Expertise in adapting to firm-specific templates and requirements while maintaining the technical rigor and
            evidentiary standards necessary for successful adjudication. Preferred approach is working with your existing
            templates to ensure consistency with your firm's standards.
          </p>
        </section>

        <section className="border-b border-gray-200 bg-slate-50 p-8">
          <h2 className="mb-4 text-2xl font-bold text-slate-800">Research Standards</h2>
          <div className="rounded border border-gray-200 bg-white p-6">
            <p className="mb-4 text-gray-700">All business plans include:</p>
            <ul className="space-y-2 text-gray-700">
              {researchStandards.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle className="mt-1 h-4 w-4 flex-shrink-0 text-slate-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-b border-gray-200 p-8">
          <h2 className="mb-6 text-2xl font-bold text-slate-800">Services Offered</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <h3 className="mb-2 font-semibold text-slate-800">Visa Categories</h3>
                <ul className="space-y-1 text-gray-700">
                  {visaCategories.map((category) => (
                    <li key={category}>• {category}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-2 font-semibold text-slate-800">Industries Served</h3>
                <p className="text-sm text-gray-700">{industriesServed}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="mb-2 font-semibold text-slate-800">Delivery & Process</h3>
                <div className="space-y-2 text-gray-700">
                  {deliveryProcess.map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-start gap-2 text-sm">
                      <Icon className="mt-1 h-4 w-4 flex-shrink-0 text-slate-600" />
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-2 font-semibold text-slate-800">Template Flexibility</h3>
                <p className="text-sm text-gray-700">
                  Adapting to your firm's existing business plan templates is preferred and ensures consistency with your
                  standards. Just provide your model document and completed intake questionnaire.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-gray-200 bg-gray-50 p-8">
          <h2 className="mb-4 text-2xl font-bold text-slate-800">What's Included</h2>
          <div className="rounded border border-gray-200 bg-white p-6">
            <h3 className="mb-3 font-semibold text-slate-800">Standard Deliverables:</h3>
            <div className="grid gap-x-6 gap-y-2 text-sm text-gray-700 md:grid-cols-2">
              {includedDeliverables.map((deliverable) => (
                <div key={deliverable} className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-600" />
                  <span>{deliverable}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-gray-200 p-8">
          <h2 className="mb-4 text-2xl font-bold text-slate-800">How It Works</h2>
          <div className="space-y-3">
            {workProcess.map(({ title, description }, index) => (
              <div key={title} className="flex gap-3">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-slate-800 text-white font-bold">
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">{title}</h3>
                  <p className="text-sm text-gray-700">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-gray-200 bg-gray-50 p-8">
          <h2 className="mb-4 text-2xl font-bold text-slate-800">Sample Work</h2>
          <p className="mb-6 text-sm italic text-gray-600">
            Excerpts below are from actual business plans with client information anonymized for confidentiality.
          </p>

          <div className="mb-6 rounded border border-gray-200 bg-white p-4">
            <h3 className="mb-3 text-sm font-semibold text-slate-800">Business Plan Scope by Visa Type</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="p-2 text-left font-semibold">Visa Type</th>
                    <th className="p-2 text-left font-semibold">Avg Pages</th>
                    <th className="p-2 text-left font-semibold">Key Focus Areas</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  {businessPlanScope.map(({ visaType, avgPages, focus }) => (
                    <tr key={visaType} className="border-t">
                      <td className="p-2">{visaType}</td>
                      <td className="p-2">{avgPages}</td>
                      <td className="p-2">{focus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {sampleProjects.map(({ title, subtitle, visaType, meta, excerptTitle, excerpt, keySections }) => (
            <article key={title} className="mb-6 rounded border border-gray-200 bg-white p-6">
              <div className="mb-3 flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-slate-800">{title}</h3>
                  <p className="text-sm text-gray-600">{subtitle}</p>
                  <p className="mt-1 text-xs text-gray-500">{meta}</p>
                </div>
                <span className="rounded bg-slate-800 px-3 py-1 text-xs text-white">{visaType}</span>
              </div>
              <div>
                <p className="mb-3 text-sm text-gray-700">
                  <span className="font-semibold">{excerptTitle}:</span>
                </p>
                <div className="rounded border-l-4 border-slate-800 bg-slate-50 p-4 text-sm leading-relaxed text-gray-800">
                  {excerpt.map((paragraph, index) => (
                    <p key={index} className={index < excerpt.length - 1 ? 'mb-3' : undefined}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
              <div className="mt-4 border-t border-gray-200 pt-4">
                <p className="mb-2 text-xs font-semibold text-gray-600">Key Sections Included:</p>
                <div className="flex flex-wrap gap-2">
                  {keySections.map((section) => (
                    <span key={section} className="rounded bg-gray-200 px-2 py-1 text-xs">
                      {section}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="border-b border-gray-200 bg-slate-50 p-8">
          <h2 className="mb-4 text-2xl font-bold text-slate-800">Client Feedback</h2>
          <div className="space-y-4">
            {testimonials.map(({ quote, author }) => (
              <blockquote key={author} className="rounded border-l-4 border-slate-800 bg-white p-6 text-gray-700">
                <p className="mb-3 italic">{quote}</p>
                <p className="text-sm text-gray-600">{author}</p>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="border-b border-gray-200 p-8">
          <h2 className="mb-4 text-2xl font-bold text-slate-800">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map(({ question, answer }) => (
              <div key={question}>
                <h3 className="mb-1 font-semibold text-slate-800">{question}</h3>
                <p className="text-sm text-gray-700">{answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-gray-200 bg-gray-50 p-8">
          <h2 className="mb-4 text-2xl font-bold text-slate-800">Pricing</h2>
          <div className="rounded border border-gray-200 bg-white p-6">
            <p className="mb-2 text-gray-700">Competitive rates based on case complexity and timeline.</p>
            <p className="text-gray-700">Contact for a customized quote tailored to your firm's needs.</p>
          </div>
        </section>

        <footer className="bg-slate-800 p-8 text-center text-white">
          <p className="mb-3 text-lg">Ready to discuss your case?</p>
          {contactFooter.map(({ label, value }) => (
            <p key={label} className="mb-1 text-sm text-slate-300">
              <span className="font-semibold">{label}:</span> {value}
            </p>
          ))}
          <a
            className="mt-3 inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-white"
            href="https://www.linkedin.com/in/lis-pardini"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin className="h-4 w-4" />
            linkedin.com/in/lis-pardini
          </a>
        </footer>
      </div>
    </div>
  );
};

export default Portfolio;
