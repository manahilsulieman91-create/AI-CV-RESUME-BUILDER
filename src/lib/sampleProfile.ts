import { Profile } from '../types';

export const sampleProfile: Profile = {
  fullName: 'Jordan Alvarez',
  title: 'Product Marketing Manager',
  email: 'jordan.alvarez@email.com',
  phone: '(415) 555-0148',
  location: 'San Francisco, CA',
  website: 'linkedin.com/in/jordanalvarez',
  summary:
    'Marketing manager with 6 years of experience running product launches and demand-gen campaigns for B2B SaaS companies. Enjoys working with cross-functional teams and writing that converts.',
  skills: [
    'Product Marketing',
    'Go-to-Market Strategy',
    'Content Strategy',
    'SQL',
    'HubSpot',
    'Google Analytics',
    'A/B Testing',
    'Team Leadership',
  ],
  experience: [
    {
      id: 'exp-1',
      role: 'Senior Marketing Manager',
      company: 'Northwind Analytics',
      location: 'San Francisco, CA',
      startDate: '2021-03',
      endDate: '',
      current: true,
      bullets: [
        'Ran the launch for a new analytics product and got a lot of signups in the first month',
        'Worked with sales team to create better messaging for enterprise deals',
        'Managed a small team of two marketers and helped them grow',
        'Wrote blog posts and case studies to support demand generation',
      ],
    },
    {
      id: 'exp-2',
      role: 'Marketing Specialist',
      company: 'Bramble Software',
      location: 'Oakland, CA',
      startDate: '2018-06',
      endDate: '2021-02',
      current: false,
      bullets: [
        'Helped run email campaigns for the product team',
        'Built landing pages for new features using the CMS',
        'Did research on competitors and presented findings to leadership',
      ],
    },
  ],
  education: [
    {
      id: 'edu-1',
      school: 'University of California, Davis',
      degree: 'B.A. in Communication',
      location: 'Davis, CA',
      startDate: '2014-09',
      endDate: '2018-05',
      details: '',
    },
  ],
};

export const sampleJobDescription = `We're looking for a Senior Product Marketing Manager to lead go-to-market strategy for our analytics platform.

Responsibilities:
- Own positioning and messaging for new product launches
- Partner with sales and customer success to build enterprise sales enablement materials
- Lead A/B testing on landing pages and campaigns to improve conversion rates
- Analyze campaign performance using SQL and analytics tools to report on ROI
- Manage and mentor a team of marketers
- Write compelling case studies, blog posts, and website copy that drive demand generation

Requirements:
- 5+ years in product marketing or growth marketing at a B2B SaaS company
- Proven track record leading successful product launches and GTM strategy
- Strong analytical skills, comfortable with SQL and dashboards
- Experience with HubSpot or similar marketing automation tools
- Excellent written communication and content strategy skills
- Experience managing or mentoring a team`;
