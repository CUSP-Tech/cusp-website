export interface JournalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}
export interface JournalArticle {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  featured?: boolean;
  intro: string;
  sections: JournalSection[];
  takeaway: string;
}
export const articles: JournalArticle[] = [
  {
    slug: "connected-retail-operations",
    category: "Retail systems",
    title: "A better retail tech stack starts with connected operations",
    excerpt: "A storefront, billing counter and stock room are not separate businesses. Why the systems behind them should share one operational picture.",
    publishedAt: "2026-12-13",
    readTime: "7 min read",
    featured: true,
    intro: "A retailer can have a polished online store and still struggle to answer a simple question: how many units are actually available to sell? The problem is rarely a lack of software. More often, it is a lack of connection between the tools people already use.",
    sections: [
      { heading: "The hidden cost of disconnected tools", paragraphs: ["When the website, point-of-sale system, inventory sheet and customer records each hold a different version of the truth, staff become the integration layer. Someone checks stock in one place, confirms an order in another and updates a spreadsheet later. That process can work at low volume, but it becomes fragile as products, locations and order channels multiply.", "The cost is not only duplicated data entry. Teams lose confidence in the numbers, customers receive inconsistent information and managers spend time reconciling yesterday instead of improving tomorrow."] },
      { heading: "Start with the flow of a product", paragraphs: ["Before choosing software, map the life of one product: where it is created, how it is purchased, where it is stored, how it is listed, how it is sold, and how returns or exchanges are recorded. Include the people and hand-offs at each step.", "This simple map reveals where the same information is entered more than once, where decisions depend on a phone call, and where a delay creates a customer-facing problem. Those are stronger starting points than a feature checklist."] },
      { heading: "Connect the records that matter", paragraphs: ["For many retailers, the first useful connections are product identity, stock quantity, order status and customer identity. A sale in one channel should update the available quantity everywhere that quantity is promised. A return should have a clear path back into stock or a reason why it cannot be resold.", "Not every business needs a large enterprise platform. A well-configured point-of-sale product, a dependable commerce platform and a small number of carefully designed integrations may be enough. Custom software becomes relevant when the workflow is distinctive or existing tools cannot represent it cleanly."] },
      { heading: "Build in stages, not in one leap", paragraphs: ["Choose one operational problem with visible consequences. Define the current process, the owner, the data involved and what a better outcome would look like. Pilot the change with a small team or product range before expanding it.", "Keep a human-readable exception process. Integrations fail, stock counts need correction and unusual orders happen. A resilient system makes exceptions visible and gives staff a safe way to resolve them rather than silently creating another spreadsheet."] },
      { heading: "The useful measure is operational confidence", paragraphs: ["A connected retail stack should help people make decisions with less reconciliation. Track practical measures such as stock discrepancies, order handling time, cancelled orders caused by availability, and time spent preparing reports. Establish a baseline before launch so improvements can be assessed honestly."] }
    ],
    takeaway: "Do not begin by buying another tool. Begin by understanding how products, orders and information move through the business. Then connect the smallest set of systems that removes the most friction."
  },
  {
    slug: "website-as-business-system",
    category: "Digital strategy",
    title: "Your website is not the strategy. It is one part of the system.",
    excerpt: "A website can look excellent and still fail commercially. Connect positioning, discovery, conversion, follow-up and measurement.",
    publishedAt: "2026-12-13",
    readTime: "6 min read",
    intro: "A website launch is easy to treat as the finish line. The design is approved, the pages are live and the team shares the link. But a website only creates business value when it fits into the way customers discover, evaluate and choose a business.",
    sections: [
      { heading: "Give the visitor a clear reason to care", paragraphs: ["The first job of a business website is not to describe everything the company can do. It is to help the right visitor recognise that they are in the right place. State who the business helps, what problem it solves and what makes its approach credible.", "Avoid leading with a long list of technologies or vague claims about innovation. Translate capabilities into outcomes a buyer can recognise: fewer manual hand-offs, a simpler buying journey, clearer stock visibility or a more useful customer portal."] },
      { heading: "Design for the questions buyers actually ask", paragraphs: ["Visitors need to understand the offer, see evidence and know what happens next. Service pages should explain scope and fit. Work pages should describe the challenge, the approach and the delivered result. Contact pages should make it easy to start a conversation without demanding an unnecessary amount of information.", "For a considered purchase, trust is built through specificity. A real process description, a clear project example and a named point of contact can be more persuasive than decorative motion or generic testimonials."] },
      { heading: "Discovery and conversion are different jobs", paragraphs: ["Search visibility helps people find a relevant page. The page itself must then answer the query and make the next step obvious. A ranking does not guarantee a useful enquiry, and a beautiful landing page cannot help if the right audience never sees it.", "Create pages around genuine customer needs and industries rather than producing near-duplicate pages for every keyword variation. Use internal links to help visitors move from a problem to a service, from a service to evidence, and from evidence to a conversation."] },
      { heading: "Connect the enquiry to what happens next", paragraphs: ["A contact form is only the beginning of a lead process. Decide who receives an enquiry, how quickly it is acknowledged, what information is needed for qualification and how the team records the next action.", "If a visitor requests a consultation, make the follow-up reliable. If the team uses a CRM, connect the form to it with consent and sensible data handling. Do not collect sensitive or unnecessary information simply because a form builder makes it possible."] },
      { heading: "Measure the whole journey", paragraphs: ["Measure more than page views. Useful indicators can include qualified enquiries, enquiry source, contact-to-meeting rate, service-page engagement and the percentage of visitors who reach a meaningful next step. Check the quality of enquiries alongside volume.", "Review the data periodically and make one purposeful improvement at a time. A website should be treated as a living business channel, not a one-off design deliverable."] }
    ],
    takeaway: "Treat the website as one connected part of your sales and service operation. Strategy defines the audience and promise; the site communicates it; follow-up and measurement turn attention into learning and opportunity."
  },
  {
    slug: "map-workflow-before-custom-software",
    category: "Product thinking",
    title: "Before you build custom software, map the workflow",
    excerpt: "Custom software is powerful, but it is not always the first answer. A practical discovery method for finding the real bottleneck.",
    publishedAt: "2026-12-13",
    readTime: "7 min read",
    sections: [
      { heading: "A feature request is not yet a problem statement", paragraphs: ["A team may ask for an app, dashboard or automated approval flow because that is the solution they can imagine. Ask what happened immediately before the request. What task is difficult? Who performs it? How often does it happen? What goes wrong when it is delayed or skipped?", "The aim is not to reject the requested solution. It is to understand the job behind it so the eventual product solves the right problem."] },
      { heading: "Map the current state", paragraphs: ["Choose one workflow and write down its trigger, steps, decisions, hand-offs, information and end state. Include the people who do the work, not only the manager who receives the report. Observe a real example if possible; the documented process and the actual process are often different.", "Mark waiting time, repeated entry, unclear ownership, missing information and exceptions. These friction points are often more valuable than a broad wish list of features."] },
      { heading: "Separate policy problems from software problems", paragraphs: ["Some delays happen because nobody knows who can approve a request. Others happen because a system cannot route it to the right person. Software can make a clear policy easier to follow, but it cannot decide an unresolved business rule on its own.", "Before automating a workflow, agree on roles, decision rules, required information and what should happen when a case does not fit the normal path."] },
      { heading: "Choose the simplest workable intervention", paragraphs: ["The answer might be a better configuration of an existing product, a small integration, a revised process, a no-code workflow or a custom application. Compare options against the real constraints: fit, cost to operate, data ownership, security, integration effort and future change.", "Custom development is justified when the process is strategically important, sufficiently distinctive, or poorly served by available tools. It should not be the default simply because a team can build it."] },
      { heading: "Define success before the first sprint", paragraphs: ["Agree on a baseline and a small number of outcomes. For example: fewer duplicate entries, shorter time from request to approval, fewer missed hand-offs or more reliable reporting. Decide how the team will observe those outcomes after release.", "Then build a narrow first version that handles the common path and makes exceptions visible. Put it in front of real users, learn from the friction and expand only when the core workflow is working."] }
    ],
    takeaway: "Map the work before modelling the software. A clear workflow gives the team a better scope, a more honest estimate and a stronger basis for deciding whether custom development is warranted."
  }
];
