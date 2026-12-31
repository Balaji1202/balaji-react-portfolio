import type { SiteConfig } from '../schema';

const config = {
  meta: {
    title: 'Balaji SV / Personal Portfolio',
    description:
      'Balaji Saravanan, Senior Founding Frontend Engineer at Atomicwork. Work, projects, writing and ways to get in touch, in a Twitter-inspired profile.',
    themeColor: '#1a91da',
  },
  header: {
    name: 'Balaji Saravanan',
    subText: 'Senior Founding Frontend Engineer',
    image: 'balaji-hi',
    background: 'header-background',
    logo: {
      type: 'b',
    },
  },
  avatar: {
    img: 'balaji-pic',
    followUrl: 'https://twitter.com/intent/follow?screen_name=heybalajisv',
  },
  profile: {
    name: 'Balaji Saravanan',
    handle: '@heybalajisv',
    desc: 'Senior Founding Frontend Engineer at Atomicwork. I head the frontend for the AI vertical. Ex-Zoho. Writing about frontend and applied AI.',
    location: 'Bengaluru, India',
    linkName: 'balajisv.vercel.app',
    link: 'https://balajisv.vercel.app',
    date: 'Feb 12',
  },
  profileHandler: {
    name: 'Balaji Saravanan',
    handle: '@heybalajisv',
    image: 'balaji-pic',
    url: 'https://twitter.com/heybalajisv',
  },
  tweets: [
    {
      id: 'about',
      pinnedMsg: 'About',
      eventDate: 'Forever',
      content: `I'm a frontend engineer in Bengaluru. At Atomicwork, I head the frontend for the AI vertical: the conversational experience where employees and IT teams get work done with AI Coworkers, and the control plane where IT gives each Coworker its role, skills and permissions and keeps full visibility into what it does.<br/><br/>Before that, I spent four years at Zoho as a frontend engineer on its low-code application platform.<br/><br/>I write about frontend engineering, systems design and applied AI at balajisv.vercel.app.`,
    },
    {
      id: 'work',
      pinnedMsg: 'Work',
      eventDate: 'May, 2023 - Present',
      eventImg: 'atomicwork',
      tweetImgHref: 'https://atomicwork.com/',
      content: `Senior Founding Frontend Engineer at Atomicwork. I joined as one of the early engineers and head the frontend for the AI vertical.<br/><br/>I've built across the AI surface: the agent builder and its MCP integrations, streaming chat and generative UI that renders widgets while the model is still responding, voice agent interfaces, and an embeddable chat that brings agents to wherever employees already work.<br/><br/>Alongside that, I set frontend standards and guide a team of engineers on architecture, reviews and delivery.`,
    },
    {
      eventDate: 'May, 2019 - May, 2023',
      eventImg: 'zoho',
      tweetImgHref: 'https://www.youtube.com/watch?v=j-DV1KZZmwc',
      content: `Before Atomicwork, I spent four years at Zoho, from intern to Member of Technical Staff, on the frontend of its low-code application platform, used by millions.<br/><br/>I worked on modules like the drag-and-drop dashboard builder and the app menu builder, which let users build complete applications with little or no code.`,
    },
    {
      id: 'education',
      pinnedMsg: 'Education',
      eventImg: 'education',
      eventDate: '2016 - 2020',
      content: `Bachelor of Engineering in Computer Science at Kongu Engineering College, affiliated to Anna University, Tamil Nadu. CGPA 8.64 / 10.`,
    },
    {
      id: 'experience',
      pinnedMsg: 'Experience',
      eventDate: 'May, 2023 - Present',
      content: `Senior Founding Frontend Engineer at Atomicwork.<br/><br/>As a founding engineer, architected the GenAI platform's core frontend, shipping 30%+ ahead of timelines. Built the agent builder, streaming chat for AI Coworkers on a generative UI framework, an embeddable chat widget, and sub-second voice agent interfaces on LiveKit.<br/><br/>React, Next.js, TypeScript, Zustand, TanStack Query, MCP and LiveKit.`,
    },
    {
      eventDate: 'July, 2020 - May, 2023',
      content: `Member of Technical Staff at Zoho Corporation.<br/><br/>Shipped frontend features for a low-code platform used by millions, handling over 1M application interactions a day. Cut bundle size by 25% by modernising the frontend with Vue.js and TypeScript, improved client-side stability by 50% with reusable component libraries, and lifted feature adoption by 18% in a quarter.`,
    },
    {
      eventDate: 'July, 2019 - July, 2020',
      content: `Project Trainee at Zoho Corporation.<br/><br/>Trained across frontend technologies and shipped features on the low-code platform. This is where I fell in love with frontend.`,
    },
    {
      eventDate: 'May, 2019 - July, 2019',
      content: `Summer Intern at Zoho Corporation.<br/><br/>Started with HTML, CSS and JavaScript, and learned how software engineering and project management work in a product company.`,
    },
    {
      id: 'projects',
      pinnedMsg: 'Projects',
      eventDate: 'I can do this all day',
      content: `Things I build outside work, to try ideas end to end: AI tools like code-intel and blog-social, and six open guides I write while learning in public.<br/><br/>Have a look at those on GitHub.`,
      extra: {
        type: 'project',
        links: [
          {
            name: 'Github',
            href: 'https://github.com/Balaji1202',
            type: 'code',
          },
        ],
      },
    },
    {
      id: 'coffee',
      pinnedMsg: 'Coffee?',
      eventDate: 'Always',
      content: ``,
      extra: {
        type: 'coffee',
      },
    },
    {
      id: 'contact',
      pinnedMsg: 'Contact',
      eventDate: 'Anytime',
      content: `You can find and reach out to me through some mediums here!`,
      extra: {
        type: 'contact',
      },
    },
  ],
  extras: [
    {
      type: 'projects',
      headerTitle: 'Projects',
      footerTitle: 'More',
      footerLink: 'https://balajisv.vercel.app/projects',
      contents: [
        {
          title: 'code-intel',
          imageHref: 'https://github.com/Balaji1202/code-intel',
          content: `An MCP server that gives AI coding agents persistent memory, recalled with semantic vector search.`,
          links: [{ name: 'Code', type: 'code', href: 'https://github.com/Balaji1202/code-intel' }],
        },
        {
          title: 'blog-social',
          imageHref: 'https://github.com/Balaji1202/blog-social',
          content: `Fetches posts from Webflow, WordPress and Medium, summarises them with AI and shares them on LinkedIn and X.`,
          links: [
            { name: 'Code', type: 'code', href: 'https://github.com/Balaji1202/blog-social' },
          ],
        },
        {
          title: 'Learning in public',
          imageHref: 'https://balajisv.vercel.app/learning',
          content: `Six open guides on AI engineering, systems engineering, product engineering, coding with agents, Java and career growth, published on GitHub Pages.`,
          links: [{ name: 'Guides', type: 'live', href: 'https://balajisv.vercel.app/learning' }],
        },
        {
          title: 'portfolio-vue and portfolio-react',
          imageHref: 'https://github.com/Balaji1202/portfolio-vue',
          content: `This portfolio and Zourney, a year-by-year timeline of my journey at Zoho, built from one set of configs in both Vue 3 and React 19.`,
          tags: 'Vue 3 | React 19 | TypeScript | Vite | Hosted on Netlify',
          links: [
            { name: 'Vue', type: 'code', href: 'https://github.com/Balaji1202/portfolio-vue' },
            { name: 'React', type: 'code', href: 'https://github.com/Balaji1202/portfolio-react' },
          ],
        },
      ],
    },
    {
      type: 'blogs',
      headerTitle: 'Blogs',
      footerTitle: 'More',
      footerLink: 'https://balajisv.vercel.app/blog',
      contents: [
        {
          title: 'Why Embedded Widgets Are Actually Distributed Systems',
          date: 'May 2026',
          imageHref:
            'https://balajisv.vercel.app/blog/why-embedded-widgets-are-actually-distributed-systems',
          content: `The hidden architecture behind Intercom-style support widgets, and why a floating chat button eventually becomes an authentication, deployment and runtime isolation problem.`,
          links: [
            {
              name: 'Read',
              type: 'blog',
              href: 'https://balajisv.vercel.app/blog/why-embedded-widgets-are-actually-distributed-systems',
            },
          ],
        },
        {
          title: 'Platform Abstraction Layers',
          date: 'May 2026',
          imageHref:
            'https://balajisv.vercel.app/blog/keeping-product-code-independent-of-where-it-runs',
          content: `How capability-driven platform abstraction layers keep product code independent of where it runs.`,
          links: [
            {
              name: 'Read',
              type: 'blog',
              href: 'https://balajisv.vercel.app/blog/keeping-product-code-independent-of-where-it-runs',
            },
          ],
        },
        {
          title: 'Composition Is How Interfaces Escape Configuration Collapse',
          date: 'May 2026',
          imageHref:
            'https://balajisv.vercel.app/blog/composition-is-how-interfaces-escape-configuration-collapse',
          content: `Why configuration-driven component systems collapse under layout pressure, and how composition changes structural ownership in UI architectures.`,
          links: [
            {
              name: 'Read',
              type: 'blog',
              href: 'https://balajisv.vercel.app/blog/composition-is-how-interfaces-escape-configuration-collapse',
            },
          ],
        },
        {
          title: 'Designing Generative UI Systems',
          date: 'May 2026',
          imageHref: 'https://balajisv.vercel.app/blog/generative-ui-systems',
          content: `Why AI interfaces are shifting from static component trees to runtime-generated interaction systems.`,
          links: [
            {
              name: 'Read',
              type: 'blog',
              href: 'https://balajisv.vercel.app/blog/generative-ui-systems',
            },
          ],
        },
        {
          title: 'Designing Streaming Chat Systems for AI Applications',
          date: 'Apr 2026',
          imageHref: 'https://balajisv.vercel.app/blog/designing-streaming-chat-systems',
          content: `Building real-time, streaming chat systems for AI workloads under real constraints.`,
          links: [
            {
              name: 'Read',
              type: 'blog',
              href: 'https://balajisv.vercel.app/blog/designing-streaming-chat-systems',
            },
          ],
        },
      ],
    },
  ],
  navigations: [
    {
      href: 'home',
      name: 'Home',
      icon: 'home',
    },
    {
      href: 'explore',
      name: 'Explore',
      icon: 'explore',
    },
    {
      href: 'about',
      subnav: true,
      name: 'About',
      icon: 'about',
    },
    {
      href: 'work',
      subnav: true,
      name: 'Work',
      icon: 'work',
    },
    {
      href: 'education',
      subnav: true,
      name: 'Education',
      icon: 'education',
    },
    {
      href: 'experience',
      subnav: true,
      name: 'Experience',
      icon: 'experience',
    },
    {
      href: 'projects',
      subnav: true,
      name: 'Projects',
      icon: 'project',
    },
    {
      href: 'coffee',
      subnav: true,
      name: 'Coffee?',
      icon: 'coffee',
    },
  ],
  contacts: [
    {
      href: 'https://www.linkedin.com/in/balaji-saravanan/',
      logo: 'linkedin',
    },
    {
      href: 'https://twitter.com/heybalajisv/',
      logo: 'twitter',
    },
    {
      href: 'mailto:balajilitsv@gmail.com',
      logo: 'mail',
    },
    {
      href: 'https://www.instagram.com/heybalajisv/',
      logo: 'instagram',
    },
  ],
} satisfies SiteConfig;

export default config;
