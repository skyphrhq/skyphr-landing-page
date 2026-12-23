import { FaqCommonCardData } from "@/app/utils/interface/data.interface";
import Link from "next/link";

export const FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "What services does Skyphr offer?",
    answer: (
      <p>
        We specialize in <span className="font-semibold">UI/UX design</span>,{" "}
        <span className="font-semibold">SaaS & web app development</span>,{" "}
        <span className="font-semibold">branding</span>, and scalable digital solutions tailored to your business needs.
      </p>
    ),
  },
  {
    question: "How long does a typical project take?",
    answer: (
      <p>
        Most projects are completed within <span className="font-semibold">2–8 weeks</span>, depending on complexity,
        with clear milestones and regular updates.
      </p>
    ),
  },
  {
    question: "What is your development process like?",
    answer: (
      <p>
        Our process includes <span className="font-semibold">discovery</span> →{" "}
        <span className="font-semibold">strategy</span> → <span className="font-semibold">design</span> →{" "}
        <span className="font-semibold">development</span> → <span className="font-semibold">testing</span> →{" "}
        <span className="font-semibold">launch</span>, ensuring smooth execution.
      </p>
    ),
  },
  {
    question: "Do you provide post-launch support?",
    answer: (
      <p>
        We offer <span className="font-semibold">post-launch support</span>,{" "}
        <span className="font-semibold">maintenance</span>, and continuous improvements to help your product scale.
      </p>
    ),
  },
  {
    question: "Who owns the source code and intellectual property after the project is completed?",
    answer: (
      <p>
        Upon full payment of the agreed project milestones,{" "}
        <span className="font-semibold">100% of the custom source code, design assets, and intellectual property</span>{" "}
        created for your project are transferred directly to you. We transfer all repositories, cloud credentials, and
        documentation so your team has complete ownership with <span className="font-semibold">zero vendor lock-in</span>.
      </p>
    ),
  },
  {
    question: "How much does a project cost?",
    answer: (
      <p>
        Pricing depends on scope, but we provide <span className="font-semibold">transparent pricing</span> with no
        hidden costs after understanding your requirements.
      </p>
    ),
  },
  {
    question: "How do we get started?",
    answer: (
      <p>
        Visit our{" "}
        <a
          href="/contact"
          title="Contact Us"
          aria-label="Contact Us"
          rel="noopener noreferrer"
          target="_blank"
          className="font-semibold underline cursor-pointer">
          Contact Us
        </a>{" "}
        page or{" "}
        <a
          href="https://cal.com/skyphr/30min"
          title="Book a Call"
          aria-label="Book a Call"
          rel="noopener noreferrer"
          target="_blank"
          className="font-semibold underline cursor-pointer">
          book a free 30-minute call
        </a>
        . We’ll understand your requirements and guide you through the next steps.
      </p>
    ),
  },
];

export const HOME_PAGE_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "Why choose Skyphr for SaaS and AI development?",
    answer: (
      <p>
        <span className="font-semibold">Skyphr</span> combines <span className="font-semibold">Product Strategy,</span>{" "}
        <span className="font-semibold">UI/UX design</span>,{" "}
        <span className="font-semibold">Software Engineering,</span> and{" "}
        <span className="font-semibold">AI expertise,</span> to help businesses build scalable digital products faster
        and more efficiently.
      </p>
    ),
  },
  {
    question: "Do you work with international clients?",
    answer: (
      <p>
        Yes. We work with <span className="font-semibold">Startups,</span>{" "}
        <span className="font-semibold">SaaS companies,</span> and{" "}
        <span className="font-semibold">Enterprises globally,</span> with a strong focus on serving businesses across
        <span className="font-semibold">Europe,</span> the <span className="font-semibold">United Kingdom,</span>{" "}
        <span className="font-semibold">North America,</span> and emerging markets.
      </p>
    ),
  },
  {
    question: "Can you build an MVP for a startup?",
    answer: (
      <p>
        Absolutely. We specialize in <span className="font-semibold">MVP development,</span> helping startups validate
        ideas, launch faster, and scale efficiently.
      </p>
    ),
  },
  {
    question: "What AI services do you provide?",
    answer: (
      <p>
        We offer <span className="font-semibold">AI automation services,</span>{" "}
        <span className="font-semibold">AI integrations,</span>{" "}
        <span className="font-semibold">workflow automation,</span>{" "}
        <span className="font-semibold">custom AI applications,</span>{" "}
        <span className="font-semibold">machine learning solutions,</span> and{" "}
        <span className="font-semibold">AI-powered product development</span>
      </p>
    ),
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer: (
      <p>
        Yes. We offer <span className="font-semibold">Product Maintenance,</span>{" "}
        <span className="font-semibold">Performance Optimization,</span>{" "}
        <span className="font-semibold">feature development,</span>{" "}
        <span className="font-semibold">AI enhancements,</span> and long-term technical support to help your product
        grow.
      </p>
    ),
  },
];

export const SKY_AI_PAGE_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "Why choose Skyphr for AI development?",
    answer: (
      <p>
        <span className="font-semibold">Skyphr</span> combines <span className="font-semibold">AI engineering,</span>{" "}
        <span className="font-semibold">software development</span>,{" "}
        <span className="font-semibold">UI/UX design,</span> and{" "}
        <span className="font-semibold">product strategy,</span> to build practical AI solutions that integrate with
        real business systems. We focus on production-ready AI applications rather than isolated prototypes.
      </p>
    ),
  },
  {
    question: "Do you work with international clients?",
    answer: (
      <p>
        Yes. <span className="font-semibold">Skyphr,</span> works with <span className="font-semibold">Startups,</span>{" "}
        <span className="font-semibold">SaaS companies,</span> and{" "}
        <span className="font-semibold">Enterprises globally,</span> with a strong focus on serving businesses across{" "}
        <span className="font-semibold">Europe,</span> <span className="font-semibold">United Kingdom,</span>{" "}
        <span className="font-semibold">North America,</span> and{" "}
        <span className="font-semibold">Emerging markets.</span>
      </p>
    ),
  },
  {
    question: "Can you build an AI MVP for a startup?",
    answer: (
      <p>
        Yes. We can help startups validate <span className="font-semibold">AI</span> product ideas through focused{" "}
        <span className="font-semibold">MVP development</span> and proof-of-concept solutions before expanding into a
        larger production system.
      </p>
    ),
  },
  {
    question: "What AI development services do you provide?",
    answer: (
      <p>
        Our <span className="font-semibold">AI development</span> services include
        <span className="font-semibold">AI agent development,</span>{" "}
        <span className="font-semibold">LLM integration,</span> <span className="font-semibold">RAG development,</span>{" "}
        <span className="font-semibold">AI chatbot development,</span>{" "}
        <span className="font-semibold">AI workflow automation,</span>{" "}
        <span className="font-semibold">custom AI applications,</span>{" "}
        <span className="font-semibold">AI-powered SaaS development,</span> and{" "}
        <span className="font-semibold">AI strategy and consulting</span>.
      </p>
    ),
  },
  {
    question: "Do you provide ongoing AI support after launch?",
    answer: (
      <p>
        Yes. We provide ongoing <span className="font-semibold">AI system maintenance,</span>{" "}
        <span className="font-semibold">monitoring,</span> <span className="font-semibold">model,</span> and{" "}
        <span className="font-semibold">workflow improvements</span>
        <span className="font-semibold">feature development,</span> <span className="font-semibold">integrations,</span>{" "}
        and <span className="font-semibold">technical support</span>
        as your AI solution evolves.
      </p>
    ),
  },
];

export const RAG_DEVELOPMENT_SERVICE_PAGE_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "What is RAG development?",
    answer: (
      <p>
        <span className="font-semibold">RAG development</span> involves building AI systems that retrieve relevant
        information from <span className="font-semibold">external or proprietary data sources</span> and provide that
        information to an <span className="font-semibold">LLM as context</span> for generating responses.
      </p>
    ),
  },
  {
    question: "What is the difference between RAG and a standard LLM application?",
    answer: (
      <p>
        A standard <span className="font-semibold">LLM application</span> primarily relies on the model&apos;s existing
        knowledge and provided prompts. A <span className="font-semibold">RAG application</span> retrieves relevant
        information from connected data sources and uses that information as{" "}
        <span className="font-semibold">context when generating responses</span>.
      </p>
    ),
  },
  {
    question: "Why should businesses use RAG?",
    answer: (
      <p>
        <span className="font-semibold">RAG</span> can help businesses connect AI applications with their own{" "}
        <span className="font-semibold">documents, databases, knowledge bases,</span> and other information sources,
        making AI systems more useful for <span className="font-semibold">business-specific applications</span>.
      </p>
    ),
  },
  {
    question: "Can you build a RAG system using our existing business data?",
    answer: (
      <p>
        Yes. RAG applications can be designed to work with sources such as{" "}
        <span className="font-semibold">documents, databases, APIs, websites, cloud storage,</span> and existing{" "}
        <span className="font-semibold">knowledge bases</span>, depending on the requirements of the project.
      </p>
    ),
  },
  {
    question: "Can RAG integrate with our existing SaaS application?",
    answer: (
      <p>
        Yes. RAG functionality can be integrated into{" "}
        <span className="font-semibold">SaaS platforms, web applications, customer portals,</span> internal tools, and
        other digital products through <span className="font-semibold">APIs and application-level integrations</span>.
      </p>
    ),
  },
  {
    question: "Can you build a custom enterprise RAG solution?",
    answer: (
      <p>
        Yes. Skyphr can develop <span className="font-semibold">custom RAG solutions</span> based on enterprise data
        sources, application requirements,{" "}
        <span className="font-semibold">security considerations, user workflows,</span> and scalability requirements.
      </p>
    ),
  },
  {
    question: "How do you improve RAG response quality?",
    answer: (
      <p>
        Response quality can be improved through better{" "}
        <span className="font-semibold">data preparation, document chunking, embeddings, retrieval strategies,</span>{" "}
        metadata filtering, <span className="font-semibold">prompt design, context management,</span> and continuous
        evaluation.
      </p>
    ),
  },
  {
    question: "Can RAG systems work with private company information?",
    answer: (
      <p>
        Yes. RAG architectures can be designed to retrieve information from{" "}
        <span className="font-semibold">private and controlled business data sources</span>, with access and security
        requirements considered as part of the <span className="font-semibold">system architecture</span>.
      </p>
    ),
  },
  {
    question: "How scalable are RAG applications?",
    answer: (
      <p>
        RAG systems can be designed to scale across increasing{" "}
        <span className="font-semibold">datasets, users, queries, integrations,</span> and AI workloads. The appropriate
        architecture depends on your application&apos;s{" "}
        <span className="font-semibold">requirements and expected scale</span>.
      </p>
    ),
  },
  {
    question: "How much does RAG development cost?",
    answer: (
      <p>
        RAG development costs depend on factors such as the{" "}
        <span className="font-semibold">
          number and type of data sources, application complexity, LLM requirements,
        </span>{" "}
        integrations, <span className="font-semibold">security requirements, infrastructure,</span> and expected scale.
        Skyphr can define the scope and provide a <span className="font-semibold">project-specific estimate</span>.
      </p>
    ),
  },
];

// hire page
export const HIRE_REACT_JS_DEVELOPER_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "How quickly can I hire a React.js developer?",
    answer: (
      <p>
        Most React.js developers can be onboarded within a few days depending on{" "}
        <span className="font-semibold">project requirements</span>, <span className="font-semibold">team size</span>,
        and technology stack complexity.
      </p>
    ),
  },
  {
    question: "Can I hire a dedicated React.js developer for a long-term project?",
    answer: (
      <p>
        Yes. We offer dedicated React.js developers for{" "}
        <span className="font-semibold">ongoing product development</span>, feature expansion, maintenance, and scaling
        initiatives.
      </p>
    ),
  },
  {
    question: "Do your React developers have SaaS experience?",
    answer: (
      <p>
        Absolutely. Our team has experience building <span className="font-semibold">SaaS platforms</span>, multi-tenant
        applications, subscription systems, and customer-facing products.
      </p>
    ),
  },
  {
    question: "Can React.js developers work with my existing team?",
    answer: (
      <p>
        Yes. Our developers seamlessly integrate with your internal engineering, product, and design teams while
        following your existing <span className="font-semibold">workflows and processes</span>.
      </p>
    ),
  },
  {
    question: "What engagement models do you offer?",
    answer: (
      <p>
        We offer <span className="font-semibold">dedicated developers</span>, team augmentation, project-based
        development, and fully managed development teams.
      </p>
    ),
  },
  {
    question: "Do you provide React.js developers with Next.js expertise?",
    answer: (
      <p>
        Yes. Many of our developers specialize in both <span className="font-semibold">React.js and Next.js</span> for
        high-performance, SEO-friendly web applications.
      </p>
    ),
  },
  {
    question: "Why should I choose React.js for my web application?",
    answer: (
      <p>
        React.js provides excellent performance, reusable components, scalability, strong community support, and faster
        development cycles, making it ideal for{" "}
        <span className="font-semibold">modern web applications and SaaS products</span>.
      </p>
    ),
  },
  {
    question: "Can you modernize our existing frontend application?",
    answer: (
      <p>
        Yes. We help businesses migrate legacy frontend systems to React.js while improving{" "}
        <span className="font-semibold">performance, maintainability, and user experience</span>.
      </p>
    ),
  },
  {
    question: "How do you ensure code quality?",
    answer: (
      <p>
        We follow industry best practices including code reviews, testing, component architecture standards,
        documentation, performance optimization, and <span className="font-semibold">continuous quality assurance</span>
        .
      </p>
    ),
  },
  {
    question: "What types of companies hire React.js developers from Skyphr?",
    answer: (
      <p>
        Startups, SaaS companies, enterprises, product-led businesses, digital agencies, and organizations looking to
        accelerate frontend development commonly hire our <span className="font-semibold">React.js developers</span>.
      </p>
    ),
  },
];

export const HIRE_NEXT_JS_DEVELOPER_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "Why should I hire a Next.js developer instead of a general React developer?",
    answer: (
      <p>
        Next.js provides advanced capabilities such as <span className="font-semibold">server-side rendering</span>,
        static site generation, image optimization, routing, and improved SEO. Dedicated Next.js developers can maximize
        these advantages to deliver higher-performing applications.
      </p>
    ),
  },
  {
    question: "Can your developers work with our internal team?",
    answer: (
      <p>
        Yes. Our Next.js developers can integrate seamlessly with your existing engineering, product, and design teams
        through <span className="font-semibold">team augmentation engagements</span>.
      </p>
    ),
  },
  {
    question: "Do you provide full-stack Next.js development?",
    answer: (
      <p>
        Yes. We offer both frontend and full-stack development services using{" "}
        <span className="font-semibold">Next.js, Node.js, APIs, databases, and cloud infrastructure</span>.
      </p>
    ),
  },
  {
    question: "Can you migrate our existing React application to Next.js?",
    answer: (
      <p>
        Absolutely. We specialize in <span className="font-semibold">React-to-Next.js migration</span>, performance
        optimization, architecture modernization, and SEO improvements.
      </p>
    ),
  },
  {
    question: "How quickly can we onboard a Next.js developer?",
    answer: (
      <p>
        Depending on project requirements, developers can typically be onboarded within{" "}
        <span className="font-semibold">a few days</span>.
      </p>
    ),
  },
  {
    question: "Do you provide ongoing maintenance and support?",
    answer: (
      <p>
        Yes. We offer long-term support, performance optimization, security updates, feature enhancements, and{" "}
        <span className="font-semibold">dedicated maintenance services</span>.
      </p>
    ),
  },
  {
    question: "Is Next.js suitable for enterprise applications?",
    answer: (
      <p>
        Yes. Next.js is widely used by enterprises because of its{" "}
        <span className="font-semibold">scalability, performance, security, and flexibility</span> for complex business
        applications.
      </p>
    ),
  },
  {
    question: "Can you build SEO-friendly SaaS platforms using Next.js?",
    answer: (
      <p>
        Absolutely. Next.js is one of the best frameworks for building{" "}
        <span className="font-semibold">SEO-optimized SaaS platforms</span>, enterprise portals, and content-driven
        applications.
      </p>
    ),
  },
];

export const HIRE_WORDPRESS_DEVELOPER_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "Why should I hire dedicated WordPress developers?",
    answer: (
      <p>
        Dedicated WordPress developers provide <span className="font-semibold">specialized expertise</span>, faster
        project delivery, improved quality, and long-term support while reducing recruitment and operational costs.
      </p>
    ),
  },
  {
    question: "Can you build custom WordPress websites from scratch?",
    answer: (
      <p>
        Yes. Our developers create fully custom WordPress websites tailored to your{" "}
        <span className="font-semibold">business requirements</span>, workflows, and branding.
      </p>
    ),
  },
  {
    question: "Do you provide WooCommerce development services?",
    answer: (
      <p>
        Yes. We develop custom WooCommerce stores, marketplaces, subscription platforms, and{" "}
        <span className="font-semibold">enterprise eCommerce solutions</span>.
      </p>
    ),
  },
  {
    question: "Can you migrate my existing website to WordPress?",
    answer: (
      <p>
        Absolutely. We provide secure website migration services while preserving{" "}
        <span className="font-semibold">content, SEO performance, and user experience</span>.
      </p>
    ),
  },
  {
    question: "How do you ensure website security?",
    answer: (
      <p>
        We follow WordPress security best practices including secure coding standards, plugin management, backups,
        monitoring, and <span className="font-semibold">vulnerability prevention</span>.
      </p>
    ),
  },
  {
    question: "Can I hire WordPress developers on a monthly basis?",
    answer: (
      <p>
        Yes. We offer flexible hiring models including{" "}
        <span className="font-semibold">dedicated monthly developers</span>, team augmentation, and project-based
        engagements.
      </p>
    ),
  },
  {
    question: "Do you provide post-launch support?",
    answer: (
      <p>
        Yes. We offer ongoing maintenance, performance optimization, security updates, and{" "}
        <span className="font-semibold">technical support</span> after launch.
      </p>
    ),
  },
  {
    question: "How quickly can a WordPress developer start?",
    answer: (
      <p>
        Depending on project requirements, developers can typically begin within a few business days after{" "}
        <span className="font-semibold">onboarding and project planning</span>.
      </p>
    ),
  },
];

export const HIRE_GSAP_DEVELOPER_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "Why should I hire GSAP animation developers?",
    answer: (
      <p>
        GSAP developers help create <span className="font-semibold">high-performance web animations</span>, interactive
        user experiences, and engaging digital products that improve user engagement and conversions.
      </p>
    ),
  },
  {
    question: "Can GSAP work with React and Next.js?",
    answer: (
      <p>
        Yes. GSAP integrates seamlessly with <span className="font-semibold">React.js, Next.js, Vue.js</span>, and other
        modern frontend frameworks.
      </p>
    ),
  },
  {
    question: "What types of projects can benefit from GSAP?",
    answer: (
      <p>
        Landing pages, SaaS applications, marketing websites, product showcases, enterprise dashboards, storytelling
        websites, and <span className="font-semibold">interactive digital experiences</span> all benefit from GSAP
        development.
      </p>
    ),
  },
  {
    question: "Do you provide ScrollTrigger development services?",
    answer: (
      <p>
        Yes. Our developers build advanced scroll-based interactions using{" "}
        <span className="font-semibold">GSAP ScrollTrigger</span> for immersive user experiences.
      </p>
    ),
  },
  {
    question: "Can you optimize existing website animations?",
    answer: (
      <p>
        Absolutely. We audit, optimize, and improve existing animation systems for better{" "}
        <span className="font-semibold">performance and user experience</span>.
      </p>
    ),
  },
  {
    question: "Do you offer dedicated GSAP developers?",
    answer: (
      <p>
        Yes. We provide <span className="font-semibold">dedicated GSAP developers</span>, team augmentation services,
        and complete project-based development teams.
      </p>
    ),
  },
  {
    question: "How do you ensure animation performance?",
    answer: (
      <p>
        We follow performance best practices, optimize rendering, reduce layout shifts, and test across devices and
        browsers to ensure <span className="font-semibold">smooth animations</span>.
      </p>
    ),
  },
  {
    question: "Can you integrate GSAP with Three.js?",
    answer: (
      <p>
        Yes. Our developers build advanced interactive experiences by combining{" "}
        <span className="font-semibold">GSAP, Three.js, WebGL</span>, and custom frontend technologies.
      </p>
    ),
  },
];

export const HIRE_FULL_STACK_DEVELOPER_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "What is a full-stack developer?",
    answer: (
      <p>
        A full-stack developer works across both{" "}
        <span className="font-semibold">front-end and back-end development</span>, handling user interfaces, databases,
        APIs, server-side logic, and application deployment.
      </p>
    ),
  },
  {
    question: "Why should I hire full-stack developers?",
    answer: (
      <p>
        Hiring full-stack developers helps reduce development complexity, improve collaboration, accelerate delivery,
        and lower overall <span className="font-semibold">development costs</span>.
      </p>
    ),
  },
  {
    question: "What technologies do your full-stack developers specialize in?",
    answer: (
      <p>
        Our developers work with{" "}
        <span className="font-semibold">
          React.js, Next.js, Node.js, TypeScript, Python, Django, Laravel, PostgreSQL, MongoDB, AWS, Azure, Docker,
          Kubernetes
        </span>
        , and more.
      </p>
    ),
  },
  {
    question: "Can I hire a dedicated full-stack developer?",
    answer: (
      <p>
        Yes. We offer dedicated developer engagement models where resources work{" "}
        <span className="font-semibold">exclusively on your project</span>.
      </p>
    ),
  },
  {
    question: "Do you provide full-stack developers for SaaS development?",
    answer: (
      <p>
        Absolutely. We specialize in <span className="font-semibold">SaaS application development</span>, multi-tenant
        architecture, subscription systems, and scalable cloud platforms.
      </p>
    ),
  },
  {
    question: "Can your developers work with our existing team?",
    answer: (
      <p>
        Yes. Our full-stack developers can seamlessly integrate with your internal engineering, product, and design
        teams.
      </p>
    ),
  },
  {
    question: "How quickly can we onboard a full-stack developer?",
    answer: (
      <p>
        Depending on project requirements, developers can typically be onboarded within{" "}
        <span className="font-semibold">a few days</span>.
      </p>
    ),
  },
  {
    question: "Do you provide post-launch support?",
    answer: (
      <p>
        Yes. We offer maintenance, monitoring, performance optimization, feature enhancements, and{" "}
        <span className="font-semibold">long-term product support</span>.
      </p>
    ),
  },
];

export const HIRE_TYPESCRIPT_DEVELOPER_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "Why should I hire TypeScript developers instead of JavaScript developers?",
    answer: (
      <p>
        TypeScript offers <span className="font-semibold">static typing</span>, improved code quality, better
        scalability, and enhanced maintainability, making it ideal for large-scale and enterprise applications.
      </p>
    ),
  },
  {
    question: "Can you migrate my existing JavaScript application to TypeScript?",
    answer: (
      <p>
        Yes. Our TypeScript developers can gradually migrate existing JavaScript applications while minimizing
        disruption and improving overall <span className="font-semibold">code quality</span>.
      </p>
    ),
  },
  {
    question: "What frameworks do your TypeScript developers work with?",
    answer: (
      <p>
        Our team works with{" "}
        <span className="font-semibold">React, Next.js, Angular, Vue.js, Node.js, NestJS, Express.js, GraphQL</span>,
        and other modern technologies.
      </p>
    ),
  },
  {
    question: "Can I hire a dedicated TypeScript developer?",
    answer: (
      <p>
        Yes. We provide dedicated TypeScript developers who work{" "}
        <span className="font-semibold">exclusively on your project</span> and integrate seamlessly with your team.
      </p>
    ),
  },
  {
    question: "Do you provide TypeScript developers for enterprise projects?",
    answer: (
      <p>
        Absolutely. We support <span className="font-semibold">enterprise software development</span>, SaaS platforms,
        internal business systems, and large-scale digital transformation initiatives.
      </p>
    ),
  },
  {
    question: "How quickly can I onboard a TypeScript developer?",
    answer: (
      <p>
        Depending on project requirements, developers can typically be onboarded within{" "}
        <span className="font-semibold">a few days</span>.
      </p>
    ),
  },
  {
    question: "Do you offer ongoing maintenance and support?",
    answer: (
      <p>
        Yes. We provide long-term support, performance optimization, feature development, and{" "}
        <span className="font-semibold">application maintenance services</span>.
      </p>
    ),
  },
  {
    question: "Can your developers work with our existing team?",
    answer: (
      <p>
        Yes. Our TypeScript developers can operate as an extension of your in-house engineering team and follow your{" "}
        <span className="font-semibold">workflows, tools, and processes</span>.
      </p>
    ),
  },
];

export const HIRE_TAILWIND_CSS_DEVELOPER_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "Why should I hire Tailwind CSS developers?",
    answer: (
      <p>
        Tailwind CSS developers help build{" "}
        <span className="font-semibold">fast, responsive, and scalable interfaces</span> while reducing development time
        and improving maintainability.
      </p>
    ),
  },
  {
    question: "Can Tailwind CSS be used for enterprise applications?",
    answer: (
      <p>
        Yes. Tailwind CSS is widely used for enterprise-grade applications due to its scalability, performance, and
        ability to support <span className="font-semibold">large design systems</span>.
      </p>
    ),
  },
  {
    question: "Do your developers work with React and Next.js?",
    answer: (
      <p>
        Yes. Our Tailwind CSS developers frequently work with{" "}
        <span className="font-semibold">React.js, Next.js, Vue.js, Angular</span>, and other modern frontend frameworks.
      </p>
    ),
  },
  {
    question: "Can you migrate our existing website to Tailwind CSS?",
    answer: (
      <p>
        Absolutely. We provide Tailwind CSS migration services from{" "}
        <span className="font-semibold">Bootstrap, custom CSS, and other frontend frameworks</span>.
      </p>
    ),
  },
  {
    question: "How quickly can I hire a Tailwind CSS developer?",
    answer: (
      <p>
        Depending on project requirements, developers can typically be onboarded within{" "}
        <span className="font-semibold">a few days</span>.
      </p>
    ),
  },
  {
    question: "Do you provide dedicated Tailwind CSS developers?",
    answer: (
      <p>
        Yes. We offer <span className="font-semibold">dedicated developers</span>, team augmentation, and project-based
        engagement models.
      </p>
    ),
  },
  {
    question: "Can Tailwind CSS improve website performance?",
    answer: (
      <p>
        Yes. Tailwind CSS helps reduce CSS complexity and enables{" "}
        <span className="font-semibold">optimized frontend performance</span> when implemented correctly.
      </p>
    ),
  },
  {
    question: "Do you offer ongoing support after development?",
    answer: (
      <p>
        Yes. We provide maintenance, performance optimization, feature enhancements, and{" "}
        <span className="font-semibold">long-term frontend support</span>.
      </p>
    ),
  },
];

export const HIRE_NODE_JS_DEVELOPER_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "Why should I hire Node.js developers for my project?",
    answer: (
      <p>
        Node.js enables fast, scalable, and efficient backend development, making it ideal for{" "}
        <span className="font-semibold">SaaS products, enterprise applications, APIs, and real-time systems</span>.
      </p>
    ),
  },
  {
    question: "What types of applications can your Node.js developers build?",
    answer: (
      <p>
        We build SaaS platforms, enterprise applications, REST APIs, GraphQL services, real-time applications,
        eCommerce platforms, and <span className="font-semibold">microservices architectures</span>.
      </p>
    ),
  },
  {
    question: "Can I hire dedicated Node.js developers?",
    answer: (
      <p>
        Yes. Skyphr offers <span className="font-semibold">dedicated Node.js developers</span>, team augmentation
        services, and fully managed development teams.
      </p>
    ),
  },
  {
    question: "Do your Node.js developers work with cloud platforms?",
    answer: (
      <p>
        Yes. Our developers have experience with{" "}
        <span className="font-semibold">AWS, Google Cloud, Microsoft Azure, Docker, Kubernetes</span>, and cloud-native
        deployments.
      </p>
    ),
  },
  {
    question: "Can you modernize existing backend systems using Node.js?",
    answer: (
      <p>
        Absolutely. We help businesses migrate legacy systems and modernize backend infrastructure using{" "}
        <span className="font-semibold">scalable Node.js architectures</span>.
      </p>
    ),
  },
  {
    question: "How quickly can I onboard Node.js developers?",
    answer: (
      <p>
        Depending on project requirements, developers can typically be onboarded within{" "}
        <span className="font-semibold">a few days</span>.
      </p>
    ),
  },
  {
    question: "Do you sign NDAs and follow security best practices?",
    answer: (
      <p>
        Yes. We follow strict confidentiality standards, sign NDAs, and implement{" "}
        <span className="font-semibold">enterprise-grade security practices</span> throughout development.
      </p>
    ),
  },
  {
    question: "Can Node.js be used for enterprise-scale applications?",
    answer: (
      <p>
        Yes. Node.js powers many large-scale enterprise systems and is highly suitable for applications requiring{" "}
        <span className="font-semibold">scalability, performance, and real-time capabilities</span>.
      </p>
    ),
  },
];

export const HIRE_FASTAPI_DEVELOPER_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "Why should I hire FastAPI developers?",
    answer: (
      <p>
        FastAPI enables faster development, better performance, automatic API documentation, and strong support for{" "}
        <span className="font-semibold">modern cloud-native and AI applications</span>.
      </p>
    ),
  },
  {
    question: "What types of applications can be built with FastAPI?",
    answer: (
      <p>
        FastAPI is ideal for SaaS platforms, enterprise applications, REST APIs, AI systems, machine learning platforms,
        microservices, and <span className="font-semibold">cloud-native applications</span>.
      </p>
    ),
  },
  {
    question: "Can FastAPI support enterprise-scale applications?",
    answer: (
      <p>
        Yes. FastAPI is designed for high-performance environments and is widely used for{" "}
        <span className="font-semibold">enterprise software, AI platforms, and large-scale backend systems</span>.
      </p>
    ),
  },
  {
    question: "Do you provide dedicated FastAPI developers?",
    answer: (
      <p>
        Yes. We offer <span className="font-semibold">dedicated FastAPI developers</span>, team augmentation services,
        and full development teams based on project requirements.
      </p>
    ),
  },
  {
    question: "Can you migrate existing applications to FastAPI?",
    answer: (
      <p>
        Absolutely. Our developers can modernize legacy systems and migrate applications from{" "}
        <span className="font-semibold">Flask, Django, or other frameworks</span> to FastAPI.
      </p>
    ),
  },
  {
    question: "Do your FastAPI developers work with cloud platforms?",
    answer: (
      <p>
        Yes. Our engineers have extensive experience with{" "}
        <span className="font-semibold">AWS, Azure, Google Cloud, Docker, Kubernetes</span>, and modern DevOps
        workflows.
      </p>
    ),
  },
  {
    question: "Can FastAPI be used for AI applications?",
    answer: (
      <p>
        Yes. FastAPI is one of the most popular frameworks for{" "}
        <span className="font-semibold">AI applications, machine learning APIs, LLM integrations</span>, and intelligent
        automation systems.
      </p>
    ),
  },
  {
    question: "How quickly can I onboard a FastAPI developer?",
    answer: (
      <p>
        Depending on project requirements, developers can typically be onboarded within{" "}
        <span className="font-semibold">a few days</span>, allowing you to start development quickly.
      </p>
    ),
  },
];

export const HIRE_PYTHON_DEVELOPER_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "Why should I hire Python developers for my project?",
    answer: (
      <p>
        Python offers rapid development, scalability, strong security, and a large ecosystem for{" "}
        <span className="font-semibold">web development, AI, automation, and enterprise applications</span>.
      </p>
    ),
  },
  {
    question: "What types of applications can your Python developers build?",
    answer: (
      <p>
        We develop SaaS platforms, web applications, enterprise software, APIs, automation tools, AI solutions, and{" "}
        <span className="font-semibold">cloud-native systems</span>.
      </p>
    ),
  },
  {
    question: "Do you provide dedicated Python developers?",
    answer: (
      <p>
        Yes. We offer <span className="font-semibold">dedicated Python developers</span>, team augmentation, and fully
        managed development teams.
      </p>
    ),
  },
  {
    question: "Which Python frameworks do you work with?",
    answer: (
      <p>
        Our team works with <span className="font-semibold">Django, Flask, FastAPI, Pyramid, Tornado</span>, and other
        modern Python frameworks.
      </p>
    ),
  },
  {
    question: "Can you help modernize existing Python applications?",
    answer: (
      <p>
        Yes. We provide application modernization, performance optimization, architecture improvements, and{" "}
        <span className="font-semibold">migration services</span>.
      </p>
    ),
  },
  {
    question: "Do you provide cloud deployment services?",
    answer: (
      <p>
        Yes. We support <span className="font-semibold">AWS, Azure, Google Cloud, Docker, Kubernetes</span>, and CI/CD
        implementation.
      </p>
    ),
  },
  {
    question: "How quickly can I hire Python developers?",
    answer: (
      <p>
        Depending on project requirements, developers can typically be onboarded within{" "}
        <span className="font-semibold">days</span>.
      </p>
    ),
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer: (
      <p>
        Yes. We provide maintenance, monitoring, performance optimization, feature enhancements, and{" "}
        <span className="font-semibold">long-term technical support</span>.
      </p>
    ),
  },
];

export const HIRE_UI_DESIGNER_FAQ_DATA = [
  {
    id: 1,
    question: "Why should I hire dedicated UI designers?",
    answer:
      "Dedicated UI designers focus entirely on creating intuitive, engaging, and scalable interfaces that improve user experience and business outcomes.",
  },
  {
    id: 2,
    question: "Can your UI designers work with our existing development team?",
    answer:
      "Yes. Our designers collaborate closely with internal engineering, product, and marketing teams to ensure smooth implementation.",
  },
  {
    id: 3,
    question: "Do you provide both UI and UX design services?",
    answer:
      "Yes. We offer end-to-end product design services, including user research, UX strategy, wireframing, prototyping, and UI design.",
  },
  {
    id: 4,
    question: "Which design tools do your UI designers use?",
    answer: "We primarily use Figma, Adobe XD, Sketch, Framer, InVision, and other modern collaboration tools.",
  },
  {
    id: 5,
    question: "Can you redesign an existing product?",
    answer:
      "Yes. We help businesses modernize outdated interfaces, improve usability, and increase customer engagement.",
  },
  {
    id: 6,
    question: "Do you create design systems?",
    answer:
      "Absolutely. We build scalable design systems and component libraries that support long-term product growth.",
  },
  {
    id: 7,
    question: "How quickly can we onboard UI designers?",
    answer: "Depending on project requirements, designers can typically be onboarded within a few days.",
  },
  {
    id: 8,
    question: "Do you support enterprise-scale design projects?",
    answer:
      "Yes. Our UI designers have experience designing complex enterprise applications, dashboards, and multi-user systems.",
  },
];

export const HIRE_WIREFRAME_DESIGNER_FAQ_DATA = [
  {
    id: 1,
    question: "Why should I hire a wireframe designer before UI design?",
    answer:
      "Wireframe designers help define structure, functionality, and user journeys before visual design begins, reducing costly revisions later in the project.",
  },
  {
    id: 2,
    question: "What is the difference between wireframes and UI design?",
    answer:
      "Wireframes focus on layout, workflows, and functionality, while UI design focuses on visual appearance, branding, colors, and aesthetics.",
  },
  {
    id: 3,
    question: "Can you create wireframes for SaaS products?",
    answer:
      "Yes. We specialize in SaaS wireframing, including dashboards, user roles, workflows, onboarding systems, and complex product structures.",
  },
  {
    id: 4,
    question: "Do you provide mobile app wireframes?",
    answer: "Yes. We design wireframes for iOS, Android, and cross-platform mobile applications.",
  },
  {
    id: 5,
    question: "Can wireframes be converted into prototypes?",
    answer:
      "Absolutely. We can transform wireframes into interactive prototypes for testing, validation, and stakeholder presentations.",
  },
  {
    id: 6,
    question: "What tools do your wireframe designers use?",
    answer: "We primarily use Figma, Adobe XD, Sketch, Balsamiq, Axure RP, Miro, and other leading UX design tools.",
  },
  {
    id: 7,
    question: "Can I hire a dedicated wireframe designer?",
    answer:
      "Yes. Skyphr offers dedicated wireframe designers, project-based engagements, and team augmentation models.",
  },
  {
    id: 8,
    question: "How long does a wireframing project take?",
    answer:
      "Project timelines depend on complexity, but most wireframing engagements range from a few days for MVP concepts to several weeks for enterprise platforms.",
  },
];

export const LLM_INTEGRATION_SERVICE_PAGE_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "What is LLM integration?",
    answer: (
      <p>
        <span className="font-semibold">LLM integration</span> is the process of connecting large language models with
        your existing applications, products, databases, workflows, or business systems to add{" "}
        <span className="font-semibold">AI-powered capabilities</span>.
      </p>
    ),
  },
  {
    question: "What can you build with LLM integration?",
    answer: (
      <p>
        We can build{" "}
        <span className="font-semibold">AI assistants, chatbots, document processing systems, AI search,</span> content
        generation features, knowledge-based applications, automated workflows, and{" "}
        <span className="font-semibold">custom AI-powered product features</span>.
      </p>
    ),
  },
  {
    question: "Can you integrate an LLM into an existing application?",
    answer: (
      <p>
        Yes. We can integrate LLM capabilities into existing{" "}
        <span className="font-semibold">SaaS platforms, web applications, dashboards, internal tools,</span> customer
        portals, and other digital products.
      </p>
    ),
  },
  {
    question: "Which LLMs can you integrate?",
    answer: (
      <p>
        We can work with leading LLM platforms and APIs, including{" "}
        <span className="font-semibold">OpenAI, Anthropic, Google Gemini,</span> and other models based on your
        technical and business requirements.
      </p>
    ),
  },
  {
    question: "Can you connect an LLM with our company data?",
    answer: (
      <p>
        Yes. We can connect LLM-powered applications with approved{" "}
        <span className="font-semibold">business data, documents, knowledge bases, databases,</span> and other
        information sources using appropriate integration architectures.
      </p>
    ),
  },
  {
    question: "Do you provide RAG-based LLM solutions?",
    answer: (
      <p>
        Yes. We can build <span className="font-semibold">Retrieval-Augmented Generation (RAG)</span> solutions that
        allow LLM applications to retrieve relevant information from your business knowledge and use it to generate{" "}
        <span className="font-semibold">contextual responses</span>.
      </p>
    ),
  },
  {
    question: "How secure is LLM integration?",
    answer: (
      <p>
        Security depends on the architecture, data, model provider, and application requirements. We design integrations
        with <span className="font-semibold">secure API handling, controlled data access, authentication,</span> and
        appropriate application-level protections.
      </p>
    ),
  },
  {
    question: "Can LLM integration reduce business costs?",
    answer: (
      <p>
        LLM integration can automate repetitive knowledge-based tasks and improve{" "}
        <span className="font-semibold">team productivity</span>. We also optimize model usage, architecture, and
        workflows to help manage <span className="font-semibold">AI infrastructure costs</span>.
      </p>
    ),
  },
  {
    question: "How long does LLM integration take?",
    answer: (
      <p>
        The timeline depends on the complexity of the use case, integrations, data requirements, and product scope.
        After understanding your requirements, we can define an appropriate{" "}
        <span className="font-semibold">development roadmap</span>.
      </p>
    ),
  },
];
export const AI_VOICE_AGENT_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "What is an AI voice agent?",
    answer: (
      <p>
        An <span className="font-semibold">AI voice agent</span> is an artificial intelligence system that can answer
        and manage phone conversations in real time. Sky can understand customer requests, answer{" "}
        <span className="font-semibold">approved questions, capture information, qualify enquiries, book appointments,</span>{" "}
        and escalate calls when human assistance is required.
      </p>
    ),
  },
  {
    question: "What can Sky's AI voice agent do?",
    answer: (
      <p>
        Sky can answer business calls, handle{" "}
        <span className="font-semibold">common customer questions, qualify leads, capture caller information,</span>{" "}
        book and reschedule appointments, schedule consultations, collect enquiry details, and save{" "}
        <span className="font-semibold">call transcripts</span> for your team.
      </p>
    ),
  },
  {
    question: "Can Sky answer calls 24/7?",
    answer: (
      <p>
        Yes. Sky is designed to handle business calls{" "}
        <span className="font-semibold">around the clock</span>, including after-hours and periods when your team is
        unavailable. This allows businesses to maintain a consistent phone response without requiring staff to answer
        every call manually.
      </p>
    ),
  },
  {
    question: "Can an AI voice agent book appointments?",
    answer: (
      <p>
        Yes. Sky can connect with scheduling systems such as{" "}
        <span className="font-semibold">Cal.com</span> to check availability, offer appointment times, confirm the
        caller&apos;s choice, and create the booking.
      </p>
    ),
  },
  {
    question: "Can Sky connect with our CRM or business tools?",
    answer: (
      <p>
        Sky can be configured around your existing{" "}
        <span className="font-semibold">business workflow</span>. Depending on your technology stack and requirements,
        Skyphr can evaluate integrations with calendars, CRMs, lead-management systems, and other business tools.
      </p>
    ),
  },
  {
    question: "Does Sky provide legal, medical, or financial advice?",
    answer: (
      <p>
        No. Sky can be configured to stay within an{" "}
        <span className="font-semibold">approved business scope</span> and escalate questions that require professional
        judgment to an appropriate human team member.
      </p>
    ),
  },
  {
    question: "Can Sky capture and qualify leads?",
    answer: (
      <p>
        Yes. Sky can ask <span className="font-semibold">predefined qualification questions</span>, collect contact
        information, understand the reason for the enquiry, capture relevant requirements, and provide your team with{" "}
        <span className="font-semibold">structured information for follow-up</span>.
      </p>
    ),
  },
  {
    question: "Can Sky be customized for my business?",
    answer: (
      <p>
        Yes. Sky can be configured around your{" "}
        <span className="font-semibold">business name, greeting, services, FAQs, opening hours, policies,</span>{" "}
        qualification questions, booking process, escalation rules, and approved responses.
      </p>
    ),
  },
  {
    question: "Which businesses can use an AI voice agent?",
    answer: (
      <p>
        AI voice agents can support many businesses that depend on inbound phone calls, including{" "}
        <span className="font-semibold">
          healthcare clinics, dental practices, law firms, home service companies, real estate agencies, salons,
          spas, agencies, and consultancies
        </span>
        , as well as other service-based businesses.
      </p>
    ),
  },
  {
    question: "Can Sky handle calls when our team is already busy?",
    answer: (
      <p>
        Yes. Sky can answer calls when your staff are{" "}
        <span className="font-semibold">serving customers, attending meetings, working on-site,</span> or otherwise
        unavailable. This helps businesses reduce missed calls and capture more enquiries without interrupting ongoing
        work.
      </p>
    ),
  },
  {
    question: "Can Sky transfer a call to a person on my team?",
    answer: (
      <p>
        Yes, if you turn <span className="font-semibold">human transfer</span> on. You add transfer contacts with a
        name, phone number and role, and choose the order they ring in. If a contact is busy, declines or doesn&apos;t
        answer, Sky tries the next person on the list.
      </p>
    ),
  },
  {
    question: "Can I control when my team receives transferred calls?",
    answer: (
      <p>
        Yes. You can set <span className="font-semibold">transfer hours for the whole team</span> and separate hours
        for each contact, including split shifts and overnight windows. Sky works out availability in your timezone and
        skips anyone who is outside their hours when the call comes in.
      </p>
    ),
  },
  {
    question: "What does my team get after each call?",
    answer: (
      <p>
        A timestamped <span className="font-semibold">transcript</span> of both sides of the call, a short{" "}
        <span className="font-semibold">summary</span>, the lead details Sky captured and an{" "}
        <span className="font-semibold">outcome</span>: booked, lead, enquiry, dropped or silent. If a transfer was
        requested, you also see why, who was tried and whether a person connected.
      </p>
    ),
  },
  {
    question: "Is Sky an AI phone receptionist?",
    answer: (
      <p>
        Yes. Sky works as an <span className="font-semibold">AI phone receptionist</span> for inbound calls. It
        answers every call 24/7, answers questions from the information you approve, takes messages for your staff,
        qualifies leads, books appointments on Cal.com and transfers the caller to your team when a person is needed.
      </p>
    ),
  },
  {
    question: "Can Sky answer after-hours calls for clinics, law firms and home services?",
    answer: (
      <p>
        Yes. Sky answers <span className="font-semibold">after-hours and weekend calls</span> so callers are not sent
        to voicemail. A clinic can let patients book appointments, a law firm can capture new client enquiries, and a
        home service company can take job details. Your team can review the transcript, summary and lead details
        afterwards.
      </p>
    ),
  },
];
export const AI_CONSULTING_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "What are AI consulting services?",
    answer: (
      <p>
        AI consulting services help businesses identify valuable AI opportunities,
        develop an <span className="font-semibold">AI strategy,</span> select suitable
        technologies, design <span className="font-semibold">AI architectures,</span>{" "}
        and plan or implement AI-powered solutions.
      </p>
    ),
  },
  {
    question: "Why does my business need an AI consultant?",
    answer: (
      <p>
        An AI consultant can help you identify practical{" "}
        <span className="font-semibold">AI use cases,</span> evaluate technology
        options, reduce implementation risks, and create a roadmap aligned with your
        business objectives.
      </p>
    ),
  },
  {
    question: "What types of AI solutions can Skyphr help plan?",
    answer: (
      <p>
        Skyphr can help plan <span className="font-semibold">AI assistants,</span>{" "}
        chatbots, <span className="font-semibold">LLM applications,</span>{" "}
        <span className="font-semibold">RAG systems,</span> AI automation workflows,
        intelligent search, AI-powered SaaS products, document processing systems,
        and custom AI applications.
      </p>
    ),
  },
  {
    question: "Can Skyphr integrate AI into an existing application?",
    answer: (
      <p>
        Yes. We can help plan and implement{" "}
        <span className="font-semibold">AI integrations</span> within existing SaaS
        platforms, websites, web applications, internal tools, and business systems.
      </p>
    ),
  },
  {
    question: "Do you provide LLM consulting?",
    answer: (
      <p>
        Yes. Skyphr provides <span className="font-semibold">LLM consulting</span>{" "}
        for businesses looking to integrate large language models into products,
        applications, workflows, and customer experiences.
      </p>
    ),
  },
  {
    question: "Do you provide RAG consulting?",
    answer: (
      <p>
        Yes. We can help businesses design{" "}
        <span className="font-semibold">RAG solutions</span> that connect AI models
        with internal documents, knowledge bases, and business data to provide more
        context-aware responses.
      </p>
    ),
  },
  {
    question: "Can you help us identify AI use cases?",
    answer: (
      <p>
        Yes. We assess your <span className="font-semibold">business processes,</span>{" "}
        workflows, technology environment, and objectives to identify practical AI
        opportunities and prioritize potential use cases.
      </p>
    ),
  },
  {
    question: "Can Skyphr build the AI solution after consulting?",
    answer: (
      <p>
        Yes. Skyphr can support the transition from{" "}
        <span className="font-semibold">AI strategy and consulting</span> into
        proof-of-concept development, custom AI development, integration, and ongoing
        optimization.
      </p>
    ),
  },
  {
    question: "How do you choose the right AI technology?",
    answer: (
      <p>
        We evaluate your business requirements, use case, data, performance
        expectations, scalability requirements, integrations, and operational needs
        before recommending an appropriate{" "}
        <span className="font-semibold">AI technology approach.</span>
      </p>
    ),
  },
  {
    question: "How do we get started with AI consulting?",
    answer: (
      <p>
        Start by sharing your <span className="font-semibold">business goals,</span>{" "}
        current challenges, existing technology, or AI idea with our team. We can
      </p>
    ),
  },
];

export const ENTERPRISE_APP_DEVELOPMENT_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "What is enterprise app development?",
    answer: (
      <p>
        Enterprise app development involves designing and building custom applications that support complex business operations, workflows, users, data, integrations, and organizational requirements.
      </p>
    ),
  },
  {
    question: "Why should businesses build custom enterprise applications?",
    answer: (
      <p>
        Custom enterprise applications allow businesses to create software around their specific workflows, processes, users, and operational requirements instead of relying entirely on generic solutions.
      </p>
    ),
  },
  {
    question: "Can Skyphr integrate enterprise applications with existing systems?",
    answer: (
      <p>
        Yes. We can develop APIs and integrations that connect enterprise applications with existing business systems, third-party platforms, databases, and other technologies.
      </p>
    ),
  },
  {
    question: "Can enterprise applications scale as the business grows?",
    answer: (
      <p>
        Yes. We use scalable application architecture and development practices designed to accommodate increasing users, data, functionality, and integrations.
      </p>
    ),
  },
  {
    question: "Can you build secure enterprise applications?",
    answer: (
      <p>
        Yes. Security can be incorporated across application architecture, authentication, authorization, access control, APIs, data handling, and development practices.
      </p>
    ),
  },
  {
    question: "Can enterprise apps include AI and automation?",
    answer: (
      <p>
        Yes. Enterprise applications can include AI-powered features, workflow automation, intelligent data processing, and other automation capabilities based on business requirements.
      </p>
    ),
  },
  {
    question: "How long does enterprise app development take?",
    answer: (
      <p>
        The timeline depends on application complexity, features, integrations, users, technology requirements, and scope. After understanding your requirements, we can define a suitable development roadmap.
      </p>
    ),
  },
  {
    question: "Does Skyphr provide ongoing enterprise application support?",
    answer: (
      <p>
        Yes. We can continue supporting, maintaining, optimizing, and scaling enterprise applications as business requirements evolve.
      </p>
    ),
  },
];
export const ONLINE_YOGA_COURSE_PLATFORM_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "What type of platform did Skyphr build for Kratika Yoga?",
    answer: (
      <p>
        Skyphr developed a custom LMS for wellness creators that combines online yoga courses, protected video course hosting, downloadable PDF programs, student dashboards, Razorpay payments, and instructor administration tools in one digital product.
      </p>
    ),
  },
  {
    question: "How do Cloudflare Stream signed HLS tokens protect paid yoga videos from link sharing?",
    answer: (
      <p>
        Lesson videos are never served from a permanent public URL. After the Node.js backend confirms that a student is logged in and enrolled in the course, it generates a signed, time-limited Cloudflare Stream playback token for that lesson. A copied link expires instead of working indefinitely, which makes casual link sharing far less useful.
      </p>
    ),
  },
  {
    question: "How do Razorpay webhooks handle automated course enrollment and failed payments?",
    answer: (
      <p>
        Students pay through Razorpay Checkout using UPI, cards, net banking, or other supported methods. The backend verifies the HMAC signature on each Razorpay webhook and creates the enrollment only for a confirmed payment, so a failed or unverified payment never unlocks a course and the student can simply retry checkout.
      </p>
    ),
  },
  {
    question: "Does the creator own her student data and avoid marketplace commission fees?",
    answer: (
      <p>
        Yes. Student accounts, enrollments, and purchase records are stored in the platform&apos;s own PostgreSQL database, not on a third-party course marketplace. As an online course platform with Razorpay checkout, it takes no marketplace commission on each sale; only standard Razorpay payment gateway fees apply.
      </p>
    ),
  },
  {
    question: "Does the platform support PDF digital products, affiliate shelves, and 1-on-1 consultations?",
    answer: (
      <p>
        Yes. Alongside video courses, the platform sells downloadable PDF guides and routine planners, shows a curated affiliate shelf of yoga mats, blocks, and accessories with outbound affiliate tracking, and lets students discover and book one-on-one consultations with the instructor.
      </p>
    ),
  },
  {
    question: "Can the instructor add new courses and maintain the platform independently?",
    answer: (
      <p>
        Yes. The React admin dashboard supports course creation, lesson organization, video uploads, PDF publishing, affiliate product updates, and learner and revenue monitoring, so day-to-day changes such as launching a new course don&apos;t require a developer.
      </p>
    ),
  },
  {
    question: "Can students track their course progress?",
    answer: (
      <p>
        Yes. The student learning portal tracks completed lessons and provides access to enrolled programs, allowing students to resume their yoga practice across desktop and mobile devices.
      </p>
    ),
  },
  {
    question: "What technologies power the platform?",
    answer: (
      <p>
        The student platform uses Next.js, React, TypeScript, and Tailwind CSS, with a Node.js and Express.js backend on PostgreSQL and Prisma ORM. The admin dashboard is built with React and Vite, while Razorpay handles payments, Cloudflare Stream handles video delivery, and Cloudinary manages media. You can{" "}
        <Link href="/hire/hire-nextjs-developers" title="hire Next.js developers" className="font-semibold underline">
          hire Next.js developers
        </Link>{" "}
        or{" "}
        <Link href="/hire/hire-nodejs-developers" title="Node.js developers" className="font-semibold underline">
          Node.js developers
        </Link>{" "}
        from Skyphr for a similar build.
      </p>
    ),
  },
  {
    question: "Can this LMS architecture be used for other industries?",
    answer: (
      <p>
        Yes. This custom online learning platform approach can be adapted for fitness educators, wellness businesses, coaches, independent instructors, and organizations that want to sell and deliver digital learning programs. Skyphr builds platforms like this through its{" "}
        <Link href="/services#software" title="custom software development" className="font-semibold underline">
          custom software development
        </Link>{" "}
        and{" "}
        <Link href="/services#application" title="web application development" className="font-semibold underline">
          web application development
        </Link>{" "}
        services, and you can see more projects in the{" "}
        <Link href="/portfolio" title="Skyphr portfolio" className="font-semibold underline">
          Skyphr portfolio
        </Link>
        .
      </p>
    ),
  },
];
export const SS_CONSULTANTS_UK_CMS_WEBSITE_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "What technologies were used to build the SS Consultants UK website?",
    answer: (
      <p>
        The core stack is Next.js 16, React 19, TypeScript and Payload CMS 3 on a Neon PostgreSQL database. Twilio, Ideal Postcodes, Resend and Cloudflare R2 are supporting services for SMS verification, address lookup, email notifications and media storage. You can{" "}
        <Link href="/hire/hire-nextjs-developers" title="hire Next.js developers" className="font-semibold underline">
          hire Next.js developers
        </Link>{" "}
        or{" "}
        <Link href="/hire/hire-typescript-developers" title="TypeScript developers" className="font-semibold underline">
          TypeScript developers
        </Link>{" "}
        from Skyphr for a similar build.
      </p>
    ),
  },
  {
    question: "Why was Payload CMS selected for this project?",
    answer: (
      <p>
        Payload CMS runs inside the same Next.js and TypeScript codebase as the website, so content models, the admin panel and the frontend share one set of types and one deployment instead of a separate hosted CMS.
      </p>
    ),
  },
  {
    question: "How does the team edit content in Payload CMS 3?",
    answer: (
      <p>
        Staff sign in to the Payload CMS 3 admin panel and edit service pages, pricing callouts, FAQs, testimonials, installation photos and global website settings using the Lexical rich text editor. The conditional questions in the boiler quote form are configured there too, so routine changes don&apos;t need a developer.
      </p>
    ),
  },
  {
    question: "How do Ideal Postcodes and Twilio OTP verification work in the boiler quote form?",
    answer: (
      <p>
        The homeowner enters a UK postcode and picks their address from Ideal Postcodes suggestions, then answers the job questions. Twilio sends a one-time passcode by SMS, and the quote request is only completed once that code is entered. The verified request is saved in Payload CMS and Resend emails the team.
      </p>
    ),
  },
  {
    question: "How do CMS updates reach the live website?",
    answer: (
      <p>
        Pages are pre-rendered with Incremental Static Regeneration (ISR) for fast loading. When the team publishes a change in Payload CMS, the affected content is revalidated, so updates appear on the live site without a full rebuild or redeploy.
      </p>
    ),
  },
  {
    question: "How are installation photos and gallery images stored and delivered?",
    answer: (
      <p>
        Images uploaded through the CMS are stored in Cloudflare R2 and delivered in modern AVIF and WebP formats, keeping installation photography and gallery pages lighter on mobile connections.
      </p>
    ),
  },
  {
    question: "How do the six service pages support local SEO and enquiry routing?",
    answer: (
      <p>
        Boiler installation, boiler servicing, boiler repairs, underfloor heating, powerflushing and central heating each have their own CMS-driven page with dynamic metadata, a canonical URL, contextual FAQs and an XML sitemap entry. Each page also has its own enquiry form, and Resend routes those requests to the appropriate business inbox.
      </p>
    ),
  },
  {
    question: "How are customer enquiries managed?",
    answer: (
      <p>
        Quote submissions and general enquiries are stored in Payload CMS. Staff can review the submitted details and move each lead through New, Contacted and Closed statuses.
      </p>
    ),
  },
  {
    question: "Why use Next.js for a lead generation website?",
    answer: (
      <p>
        Next.js supports reusable page templates, pre-rendered content, dynamic metadata and performance-focused frontend development, which suits marketing and lead generation websites with many service pages. You can see more Next.js projects in the{" "}
        <Link href="/portfolio" title="Skyphr portfolio" className="font-semibold underline">
          Skyphr portfolio
        </Link>
        .
      </p>
    ),
  },
];
export const SKY_AI_VOICE_CALLING_AGENT_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "What is the Sky AI Voice Agent?",
    answer: (
      <p>
        Sky is an AI voice calling platform built by Skyphr. It acts as an autonomous phone receptionist for inbound business calls, helping answer enquiries, qualify leads, manage appointments and transfer callers to human staff when required.
      </p>
    ),
  },
  {
    question: "How does an AI voice agent handle inbound business calls?",
    answer: (
      <p>
        An AI voice agent connects a telephone call to a real-time voice processing workflow. In Sky, Plivo handles telephony routing and VideoSDK supports the real-time voice pipeline, allowing the system to interact with callers through conversation.
      </p>
    ),
  },
  {
    question: "Can Sky qualify leads automatically?",
    answer: (
      <p>
        Yes. Sky uses OpenAI-powered structured extraction to process completed call transcripts and identify available lead information, including caller name, phone number, email, company, project scope and budget.
      </p>
    ),
  },
  {
    question: "Can the AI receptionist book appointments during a call?",
    answer: (
      <p>
        Yes. Sky integrates with Cal.com to check live availability and support appointment booking, rescheduling and cancellation during the call. HMAC-verified webhooks help synchronize booking updates with the platform.
      </p>
    ),
  },
  {
    question: "Can an AI voice agent transfer a call to a human?",
    answer: (
      <p>
        Yes. Sky supports live warm call transfers. When a caller requests a team member or a configured escalation condition applies, the system can transfer the active call to a human phone line with relevant context.
      </p>
    ),
  },
  {
    question: "Does Sky provide call transcripts and AI summaries?",
    answer: (
      <p>
        Yes. Completed calls can generate timestamped transcripts, concise AI-generated summaries and outcome labels. Business owners can review and filter call records through the client dashboard.
      </p>
    ),
  },
  {
    question: "How does Sky keep different businesses' data separate?",
    answer: (
      <p>
        Sky uses a multi-tenant architecture with tenant-level isolation across its 31 database models and scoped API authorization. Its security implementation also includes JWT authentication, Argon2id password hashing and administrator TOTP two-factor authentication.
      </p>
    ),
  },
  {
    question: "What technologies were used to build Sky?",
    answer: (
      <p>
        The documented stack includes Python 3.12, FastAPI, PostgreSQL, SQLAlchemy, Next.js 15, React 19, Vite, Plivo, VideoSDK, OpenAI, Cal.com and Procrastinate, alongside the platform&apos;s hosting, notification, security and testing tools.
      </p>
    ),
  },
  {
    question: "Does Sky include a dashboard for business owners?",
    answer: (
      <p>
        Yes. The Next.js client dashboard provides access to call activity, transcripts, AI summaries, lead management, calendar bookings, agent settings and usage analytics.
      </p>
    ),
  },
  {
    question: "Can Sky support multiple businesses on one platform?",
    answer: (
      <p>
        Yes. Sky is designed as a multi-tenant B2B SaaS platform. Each business can have its own provisioned phone numbers, agent configuration, knowledge base, calendar integration, alert rules and usage tracking.
      </p>
    ),
  },
  {
    question: "What happens to tasks after a call ends?",
    answer: (
      <p>
        Post-call operations run through the Procrastinate background worker and scheduler. Documented tasks include call summarization, structured lead extraction, notifications, CSV report generation, booking synchronization and usage rollups.
      </p>
    ),
  },
  {
    question: "Can Sky handle Ahmedabad real estate client calls?",
    answer: (
      <p>
        Yes. For builders and real estate teams in Ahmedabad and across Gujarat, Sky can answer buyer enquiry calls around the clock, ask about budget, location and unit preferences, book site visits through Cal.com and warm-transfer serious buyers to the sales team. This is a deployment workflow Sky is configured for, not a named client case.
      </p>
    ),
  },
  {
    question: "Which industries can use Sky for inbound call automation?",
    answer: (
      <p>
        Sky suits any business whose phone calls follow a repeatable pattern. Clinics use it as an AI phone receptionist for overflow calls and Cal.com phone appointment booking, field service teams use it to capture after-hours calls and escalate urgent jobs, and B2B agencies use it to qualify enquiries and hand prospects to a discovery call.
      </p>
    ),
  },
  {
    question: "How is Sky configured for a new industry or business?",
    answer: (
      <p>
        Because Sky is a multi-tenant voice AI platform, each business gets its own agent profile, phone number, knowledge base, Cal.com calendar connection, transfer rules and alert thresholds. Setting it up for a new industry means writing that business&apos;s questions, qualification criteria and escalation rules into its versioned agent profile, without changing the platform itself.
      </p>
    ),
  },
  {
    question: "Can Sky be used as a custom AI receptionist for a service business?",
    answer: (
      <p>
        Sky is built for service-business inbound call workflows, including answering enquiries, capturing lead details, scheduling appointments and escalating calls to human staff. Businesses can explore the live product to assess its fit for their call-handling requirements.
      </p>
    ),
  },
];

export const AI_EVENT_PHOTO_MATCHING_PLATFORM_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "What is this AI event photo matching platform and how does it work?",
    answer: (
      <p>
        It is an AI-powered event photo delivery platform that uses facial recognition to help guests find their photographs. Guests scan an event QR code, complete selfie liveness verification and receive a personalized gallery based on facial matching.
      </p>
    ),
  },
  {
    question: "Which AI technology powers the photo matching system?",
    answer: (
      <p>
        The platform uses AWS Rekognition for face detection, indexing and similarity-based searches across event galleries. AWS Amplify Liveness is integrated into the guest verification workflow.
      </p>
    ),
  },
  {
    question: "How does facial recognition development help automate event photography?",
    answer: (
      <p>
        Facial recognition can automate photo identification by detecting and matching faces across large image collections. This reduces the need for manual tagging and helps photographers deliver personalized event galleries.
      </p>
    ),
  },
  {
    question: "How does the platform defend against selfie spoofing?",
    answer: (
      <p>
        AWS Amplify Liveness runs an active check during selfie capture, asking the guest to move their face into an on-screen frame while it analyses the video for signs of a live person. Face matching only starts after the check passes, which helps reject printed photographs, screen replays and other spoofing attempts.
      </p>
    ),
  },
  {
    question: "Do guests need to download an application to access their photographs?",
    answer: (
      <p>
        No. Guests can scan the event QR code and access the mobile-first web application through their browser. They can complete verification, view matched photographs and download their images without installing a separate app.
      </p>
    ),
  },
  {
    question: "How does the platform handle thousands of event photographs?",
    answer: (
      <p>
        The platform uses direct-to-cloud uploads through Cloudflare R2 and asynchronous processing through AWS Lambda and SQS. AWS Rekognition handles face indexing and matching across event-specific collections.
      </p>
    ),
  },
  {
    question: "How long are guest selfies and face data kept?",
    answer: (
      <p>
        Each event has its own AWS Rekognition face collection, so a selfie is only compared with that event&apos;s photographs. Reference selfies are stored only with their event and, when the event expires, the platform deletes them along with the event&apos;s face collection and photographs. Data is encrypted in transit over HTTPS/TLS and at rest in Cloudflare R2 and PostgreSQL. These controls are designed with India&apos;s Digital Personal Data Protection (DPDP) Act and the GDPR in mind; the platform does not hold a formal privacy or biometric certification.
      </p>
    ),
  },
  {
    question: "How do presigned photo uploads work, and are there upload limits?",
    answer: (
      <p>
        The studio portal requests a short-lived presigned URL for each photo, and the browser uploads that file straight to Cloudflare R2 without routing it through the backend API. Each URL covers a single file and expires shortly after it is issued, so upload links cannot be reused for long or for other files. Uploads run in parallel, and galleries of thousands of photographs per event have been tested.
      </p>
    ),
  },
  {
    question: "Can guests find photos across a multi-day event with one QR code?",
    answer: (
      <p>
        Yes. Studios can link related events, such as a wedding ceremony, reception and other days of a celebration, into a master QR group. Guests scan one code and see their matched photographs across all the linked events.
      </p>
    ),
  },
  {
    question: "Can photography studios white-label the guest gallery?",
    answer: (
      <p>
        Yes. Studios can add their own logo and accent colours to the guest gallery, and the platform attribution badge is optional. Admin, Photographer and Viewer roles let each studio manage its own team and events.
      </p>
    ),
  },
  {
    question: "Can Skyphr build a similar AI-powered SaaS application?",
    answer: (
      <p>
        Yes. Skyphr offers custom computer vision development and serverless SaaS engineering through its{" "}<Link href="/services#ai-ml" title="AI/ML services" className="font-semibold underline">AI/ML services</Link> and{" "}<Link href="/services/ai-development-services" title="AI development services" className="font-semibold underline">AI development services</Link>. You can also{" "}<Link href="/hire/hire-ai-developers" title="hire AI developers" className="font-semibold underline">hire AI developers</Link>,{" "}<Link href="/hire/hire-nodejs-developers" title="Node.js developers" className="font-semibold underline">Node.js developers</Link> or{" "}<Link href="/hire/hire-nextjs-developers" title="Next.js developers" className="font-semibold underline">Next.js developers</Link> for an existing product, or see more projects in the{" "}<Link href="/portfolio" title="Skyphr portfolio" className="font-semibold underline">Skyphr portfolio</Link>.
      </p>
    ),
  },
];

export const HEALTHCARE_DOCTOR_APPOINTMENT_BOOKING_APP_FAQ_DATA: FaqCommonCardData[] = [
  {
    question: "What is CareSlot?",
    answer: (
      <p>
        CareSlot is a healthcare appointment booking platform featuring an iOS and Android patient application alongside web dashboards for doctors and administrators. It supports doctor discovery, appointment scheduling, medical records and patient communication.
      </p>
    ),
  },
  {
    question: "What features are included in the healthcare mobile application?",
    answer: (
      <p>
        The application includes doctor search, appointment booking, patient profiles, family management, prescriptions, medical report uploads, medicine reminders, real-time messaging and push notifications.
      </p>
    ),
  },
  {
    question: "Does the application support real-time appointment booking?",
    answer: (
      <p>
        Yes. The platform uses WebSocket communication to synchronise appointment availability. If another patient books a selected slot, the application immediately informs the user that the slot is no longer available.
      </p>
    ),
  },
  {
    question: "Which technologies were used to develop the mobile application?",
    answer: (
      <p>
        The mobile application was developed using React Native, Expo and TypeScript. The backend uses Node.js, Express, PostgreSQL, Prisma and Socket.IO for API operations, data management and real-time communication.
      </p>
    ),
  },
  {
    question: "Does the healthcare app support multiple languages?",
    answer: (
      <p>
        Yes. The application supports English, Hindi and Gujarati, with dedicated font support and layouts designed to accommodate translated content.
      </p>
    ),
  },
  {
    question: "Can patients manage family members through the application?",
    answer: (
      <p>
        Yes. Patients can create family profiles and manage appointments and healthcare records for family members through a single account.
      </p>
    ),
  },
  {
    question: "How do the doctor and admin dashboards work alongside the patient mobile app?",
    answer: (
      <p>
        Patients book and manage visits in the iOS and Android app, while doctors use a web dashboard to review daily
        appointments, confirm booking requests, set weekly availability, view patient-uploaded files and reply to
        messages. Administrators handle doctor onboarding and platform operations from a separate dashboard, and Socket.IO
        keeps all three in sync, so a new booking or message appears on the other side in real time.
      </p>
    ),
  },
  {
    question: "Can patients upload and access medical reports?",
    answer: (
      <p>
        Yes. Patients can upload medical reports and scans using their camera, photo library or PDF files. They can also access prescriptions and organise records by family member.
      </p>
    ),
  },
  {
    question: "How does CareSlot protect patient data, and is it HIPAA compliant?",
    answer: (
      <p>
        CareSlot uses role-based access control, so patients, doctors and administrators can only reach the data and
        actions their role allows. Data is encrypted in transit over HTTPS/TLS and at rest in the database and private
        file storage, and sign-in uses email one-time codes with short-lived access tokens. These controls support readiness
        for India&apos;s Digital Personal Data Protection (DPDP) Act and the GDPR. CareSlot is not HIPAA certified and does
        not operate under a Business Associate Agreement, so any formal compliance review sits with the healthcare provider
        that runs it.
      </p>
    ),
  },
  {
    question: "Can CareSlot integrate with EHR/EMR systems, labs or payment gateways?",
    answer: (
      <p>
        These integrations are not part of the current release: consultation fees are paid at the clinic, and medical
        records come from prescriptions and patient uploads. The Node.js REST API, PostgreSQL data model and role-based
        access are structured so that EHR/EMR, lab or payment gateway integrations can be added as separate services when
        a clinic needs them.
      </p>
    ),
  },
  {
    question: "How long does a multi-clinic rollout take, and which languages are supported?",
    answer: (
      <p>
        The platform already supports many doctors, each with their own clinic, availability and dashboard, with
        administrators handling doctor onboarding. The patient app is available in English, Hindi and Gujarati, with
        dedicated fonts and layouts tested for longer translated text. Rollout timelines depend on the number of clinics,
        integrations and additional languages, so Skyphr scopes them for each project.
      </p>
    ),
  },
  {
    question: "Can Skyphr build a similar healthcare app?",
    answer: (
      <p>
        Yes. Skyphr builds custom healthcare software, from patient mobile apps to doctor dashboards and real-time
        backends, through its{" "}
        <Link href="/services/mobile-app-development" title="mobile app development" className="font-semibold underline">
          mobile app development
        </Link>{" "}
        and{" "}
        <Link href="/services#application" title="application development services" className="font-semibold underline">
          application development services
        </Link>
        . You can also{" "}
        <Link href="/hire/hire-full-stack-developers" title="hire full-stack developers" className="font-semibold underline">
          hire full-stack developers
        </Link>{" "}
        or{" "}
        <Link href="/hire/hire-nodejs-developers" title="Node.js developers" className="font-semibold underline">
          Node.js developers
        </Link>{" "}
        for an existing product, or see more projects in the{" "}
        <Link href="/portfolio" title="Skyphr portfolio" className="font-semibold underline">
          Skyphr portfolio
        </Link>
        .
      </p>
    ),
  },
];
