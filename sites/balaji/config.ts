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
      content: `Some clutters in the name of personal and pet projects really helped in honing my knowledge of front-end technologies and in having some grasp on full stack technologies.<br/><br/>Have a look at those in the repo.`,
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
      footerLink: 'https://github.com/Balaji1202?tab=repositories',
      contents: [
        {
          title: 'Gradient Genertor',
          image: 'gradient-generator',
          date: 'May 2020',
          imageHref: 'https://balajisv-gradient-generator.vercel.app/',
          content: `A simple gradient generator app with undo/redo capablity which lets you generate gradients and copy the CSS code with a single click. Built in no time with NextJS`,
          tags: 'NextJs | ReactJs(Typescript) | Zustand | Hosted on Vercel',
          links: [
            {
              name: 'Live',
              type: 'live',
              href: 'https://balajisv-gradient-generator.vercel.app/',
            },
            {
              name: 'Code',
              type: 'code',
              href: 'https://github.com/Balaji1202/gradient-generator',
            },
          ],
        },
        {
          title: 'Mocked APIs',
          image: 'mockapis',
          date: 'May 2020',
          imageHref: 'https://mock-apis-balaji.herokuapp.com/',
          content: `Thousands of mocked data over various categories absolutely free for development purpose without any restrictions.`,
          tags: 'JavaScript(VueJS) | HTML | CSS | NodeJS | MongoDB | Hosted on Heroku',
          links: [
            {
              name: 'Live',
              type: 'live',
              href: 'https://mock-apis-balaji.herokuapp.com/',
            },
            {
              name: 'Code',
              type: 'code',
              href: 'https://github.com/Balaji1202/mock-apis',
            },
          ],
        },
        {
          title: 'Tic-Tac-Toe',
          image: 'tictactoe',
          date: 'April 2020',
          imageHref: 'https://balaji1202.github.io/TicTacToe/src/index.html',
          content: `A paperless Tic-Tac-Toe game where you could play with your friend or with the inbuilt AI friend.`,
          tags: 'JavaScript(VueJS) | HTML | CSS | Hosted on Github pages',
          links: [
            {
              name: 'Live',
              type: 'live',
              href: 'https://balaji1202.github.io/TicTacToe/src/index.html',
            },
            {
              name: 'Code',
              type: 'code',
              href: 'https://github.com/Balaji1202/TicTacToe',
            },
          ],
        },
        {
          title: 'Your weather',
          image: 'weather',
          date: 'March 2020',
          imageHref: 'https://balaji1202.github.io/WeatherApp/src/index.html',
          content: `A weather app which lets you know your location's current weather in an animated format.`,
          tags: 'JavaScript(VueJS) | HTML | CSS | Hosted on Github pages',
          links: [
            {
              name: 'Live',
              type: 'live',
              href: 'https://balaji1202.github.io/WeatherApp/src/index.html',
            },
            {
              name: 'Code',
              type: 'code',
              href: 'https://github.com/Balaji1202/WeatherApp',
            },
          ],
        },
      ],
    },
    {
      type: 'blogs',
      headerTitle: 'Blogs',
      footerTitle: 'More',
      footerLink: 'https://heybalajisv.medium.com/',
      contents: [
        {
          title: 'The Power of a Good Git Commit Message',
          image: 'git-commit',
          date: 'Jan 2023',
          imageHref:
            'https://medium.com/@heybalajisv/the-power-of-a-good-git-commit-message-9840de6a13d1',
          content: `As a developer, you are constantly working on code and making changes to projects. Git commit messages are an important tool that help you and your team track the history of a project and understand the changes that have been made. A good commit message can make all the difference in the success of a project.`,
          links: [
            {
              name: 'Read',
              type: 'blog',
              href: 'https://medium.com/@heybalajisv/the-power-of-a-good-git-commit-message-9840de6a13d1',
            },
          ],
        },
        {
          title: 'Committed to the wrong branch',
          image: 'fallenice',
          date: 'Jun 2020',
          imageHref: 'https://twobytwelve.blogspot.com/2020/06/committed-to-wrong-branch.html',
          content: `A blog on the mistakes I did soon after joining in my junior front-end role. Knowing these might help you in avoiding these common mistakes and help you to overcome it.`,
          links: [
            {
              name: 'Read',
              type: 'blog',
              href: 'https://twobytwelve.blogspot.com/2020/06/committed-to-wrong-branch.html',
            },
          ],
        },
        {
          title: 'ES11 - The JS Show - Part 2',
          image: 'es11',
          date: 'April 2020',
          imageHref: 'https://twobytwelve.blogspot.com/2020/04/es11-js-show-part-2.html',
          content: `The most desired features of ES2020 AKA ES11. Every JavaScript developer must be aware on the latest development evolving in their core tech. Here is a blog on the new features of JavaScript.`,
          links: [
            {
              name: 'Read',
              type: 'blog',
              href: 'https://twobytwelve.blogspot.com/2020/04/es11-js-show-part-2.html',
            },
          ],
        },
        {
          title: 'A drop of honey',
          image: 'honey',
          date: 'January 2020',
          imageHref: 'https://twobytwelve.blogspot.com/2019/12/a-drop-of-honey.html',
          content: `A writing which contrasts two different perspectives of two different famous authors on their thoughts on handling people.`,
          tags: 'JavaScript(VueJS) | HTML | CSS | Hosted on Github pages',
          links: [
            {
              name: 'read',
              type: 'blog',
              href: 'https://twobytwelve.blogspot.com/2019/12/a-drop-of-honey.html',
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
