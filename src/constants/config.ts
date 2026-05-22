type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  social: {
    github: string;
    linkedin: string;
    instagram: string;
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    feedbacks: TSection;
    works: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: "Shusil Chaudhary — Portfolio",
    fullName: "Shusil Chaudhary",
    email: "shusilchy2024@gmail.com",
  },
  hero: {
    name: "Shusil Chaudhary",
    p: ["I build systems that ship fast and scale.", "Full-Stack Developer | Laravel · React · Node.js · PHP"],
  },
  social: {
    github: "https://github.com/shusilchaudhary",
    linkedin: "https://www.linkedin.com/in/shusilchaudhary",
    instagram: "https://www.instagram.com/chy_shusil/",
  },
  contact: {
    p: "Get in touch",
    h2: "Contact.",
    form: {
      name: {
        span: "Your Name",
        placeholder: "What's your name?",
      },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: {
        span: "Your Message",
        placeholder: "What do you want to say?",
      },
    },
  },
  sections: {
    about: {
      p: "Introduction",
      h2: "Overview.",
      content: `Full-Stack Developer with 2 years at Code Comma Tech, shipping 30+ production projects. Expert in Laravel, PHP, React.js, Node.js, Express.js, MongoDB, PostgreSQL and MySQL. Built and deployed a full e-commerce platform with admin dashboard on Vercel. Acquired 10+ clients via cold outreach. I build systems that ship fast and scale.`,
    },
    experience: {
      p: "What I have done so far",
      h2: "Work Experience.",
    },
    feedbacks: {
      p: "What others say",
      h2: "Testimonials.",
    },
    works: {
      p: "My work",
      h2: "Projects.",
      content: `The following projects showcase my skills and experience through real-world examples of my work. Each project represents a production system — from e-commerce platforms and SaaS apps to consultancy and restaurant sites — built and shipped with Laravel, React.js, Node.js and more.`,
    },
  },
};
