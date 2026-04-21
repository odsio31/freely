import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Bot, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { getAssistantProvider, isAssistantLLMConfigured, queryAssistantLLM } from '../../services/aiAssistantService';

const CHAT_STORAGE_KEY = 'freely-ai-assistant-chat-v1';
const MAX_STORED_MESSAGES = 40;

function detectRole(pathname) {
  const lowerPath = String(pathname || '').toLowerCase();
  const savedUserType = String(localStorage.getItem('userType') || '').toLowerCase();

  let profileRole = '';
  try {
    profileRole = String(JSON.parse(localStorage.getItem('userProfile') || '{}')?.role || '').toLowerCase();
  } catch {
    profileRole = '';
  }

  if (lowerPath.includes('dashboard-freelancer') || lowerPath.includes('freelancer-dashboard')) {
    return 'freelancer';
  }

  if (lowerPath.includes('dashboard-client') || lowerPath === '/dashboard') {
    return 'client';
  }

  if (lowerPath.includes('dashboard-admin') || lowerPath.includes('admin-dashboard')) {
    return 'admin';
  }

  if (savedUserType.includes('freelancer') || profileRole.includes('freelancer')) {
    return 'freelancer';
  }

  if (savedUserType.includes('client') || profileRole.includes('client')) {
    return 'client';
  }

  if (savedUserType.includes('admin') || profileRole.includes('admin')) {
    return 'admin';
  }

  return 'guest';
}

const DEFAULT_SCENARIO = {
  label: 'digital project',
  clientBudget: '120,000-350,000 DZD',
  freelancerQuote: '90,000-280,000 DZD',
  deliverables: ['clear scope', 'reviewable first version', 'final handoff'],
  skills: ['relevant portfolio', 'clear communication', 'QA/testing'],
  optionalSkills: ['copy support', 'analytics setup'],
  proposalFocus: 'business goal, delivery plan, timeline, and review checkpoints',
  riskNote: 'vague scope, unlimited revisions, and fixed price without milestones',
  rolePrimary: 'one proven lead freelancer',
  roleSecondary: 'specialist support only if scope clearly needs it',
  milestoneSplit: '30% kickoff, 40% execution, 30% final approval',
};

const SCENARIOS = [
  {
    label: 'landing page',
    terms: ['landing page', 'landingpage', 'one-page site', 'marketing page'],
    clientBudget: '50,000-120,000 DZD',
    freelancerQuote: '40,000-100,000 DZD',
    deliverables: ['page structure', 'responsive build', 'CTA or form integration'],
    skills: ['UI/UX or web design', 'front-end build', 'basic conversion thinking'],
    optionalSkills: ['copywriting', 'SEO basics'],
    proposalFocus: 'conversion goal, section plan, mobile responsiveness, and delivery date',
    riskNote: 'asking for copy, design, development, SEO, and multiple revisions in one low fixed price',
    rolePrimary: 'designer-developer or landing-page specialist',
    roleSecondary: 'copywriter if messaging is not ready',
    milestoneSplit: '40% wireframe/design, 40% build, 20% launch fixes',
  },
  {
    label: 'business website',
    terms: ['website', 'company site', 'corporate site', 'portfolio site'],
    clientBudget: '120,000-320,000 DZD',
    freelancerQuote: '100,000-260,000 DZD',
    deliverables: ['site map', 'responsive pages', 'contact or lead form'],
    skills: ['web design', 'front-end or CMS development', 'content structuring'],
    optionalSkills: ['speed optimization', 'basic SEO setup'],
    proposalFocus: 'page count, CMS/edit flow, deadline, and approval process',
    riskNote: 'not defining page count, content ownership, or revision rounds',
    rolePrimary: 'web designer or full-stack website builder',
    roleSecondary: 'SEO helper if discoverability matters',
    milestoneSplit: '30% scope/design, 40% page build, 30% content and launch',
  },
  {
    label: 'e-commerce store',
    terms: ['e-commerce', 'ecommerce', 'online store', 'shopify', 'woocommerce', 'store'],
    clientBudget: '250,000-700,000 DZD',
    freelancerQuote: '220,000-650,000 DZD',
    deliverables: ['catalog and product flow', 'cart and checkout', 'payment or shipping setup'],
    skills: ['e-commerce platform experience', 'payment integration', 'conversion UX'],
    optionalSkills: ['email automation', 'analytics'],
    proposalFocus: 'catalog complexity, payment flow, admin workflow, and launch support',
    riskNote: 'custom features hidden inside a basic store budget',
    rolePrimary: 'Shopify/WooCommerce or custom commerce specialist',
    roleSecondary: 'designer for product page polish',
    milestoneSplit: '25% setup, 35% catalog and theme, 25% checkout/integrations, 15% launch QA',
  },
  {
    label: 'mobile app',
    terms: ['mobile app', 'ios app', 'android app', 'flutter', 'react native', 'app'],
    clientBudget: '400,000-1,200,000 DZD',
    freelancerQuote: '350,000-1,000,000 DZD',
    deliverables: ['user flows', 'core screens', 'API-connected build'],
    skills: ['mobile development', 'API integration', 'testing and release prep'],
    optionalSkills: ['UI design', 'backend support'],
    proposalFocus: 'must-have features, supported devices, timeline, and testing scope',
    riskNote: 'trying to build admin panel, backend, and full mobile app under one small budget',
    rolePrimary: 'mobile app developer with shipped apps',
    roleSecondary: 'backend or UI support if product is not defined',
    milestoneSplit: '20% scope, 30% design/prototype, 35% build, 15% QA/handoff',
  },
  {
    label: 'SaaS dashboard',
    terms: ['dashboard', 'admin panel', 'saas', 'analytics dashboard', 'crm'],
    clientBudget: '250,000-800,000 DZD',
    freelancerQuote: '220,000-700,000 DZD',
    deliverables: ['role-based screens', 'tables and charts', 'API or database integration'],
    skills: ['React/Vue dashboard work', 'API design', 'state management and testing'],
    optionalSkills: ['data visualization', 'UX writing'],
    proposalFocus: 'user roles, data sources, core workflows, and acceptance criteria',
    riskNote: 'not defining user roles, permissions, or data sources early',
    rolePrimary: 'front-end or full-stack dashboard specialist',
    roleSecondary: 'designer for information architecture',
    milestoneSplit: '25% planning, 35% core workflows, 25% reporting/views, 15% QA',
  },
  {
    label: 'branding or design package',
    terms: ['logo', 'branding', 'brand identity', 'figma', 'ui design', 'ux design', 'design system'],
    clientBudget: '60,000-180,000 DZD',
    freelancerQuote: '50,000-160,000 DZD',
    deliverables: ['concept options', 'color/type system', 'usable source files'],
    skills: ['branding or UI/UX design', 'Figma/Adobe workflow', 'presentation clarity'],
    optionalSkills: ['copy direction', 'mockups'],
    proposalFocus: 'style direction, deliverables, revision rounds, and source files',
    riskNote: 'asking for full brand strategy and many asset types inside a logo-only budget',
    rolePrimary: 'branding designer or UI/UX designer',
    roleSecondary: 'copywriter if messaging is part of the brief',
    milestoneSplit: '40% concepts, 35% refinement, 25% final assets',
  },
  {
    label: 'SEO or marketing campaign',
    terms: ['seo', 'marketing', 'content', 'ads', 'facebook ads', 'google ads', 'campaign'],
    clientBudget: '70,000-220,000 DZD',
    freelancerQuote: '60,000-200,000 DZD',
    deliverables: ['strategy plan', 'channel setup', 'performance reporting'],
    skills: ['campaign strategy', 'analytics', 'content or ad execution'],
    optionalSkills: ['design support', 'landing page optimization'],
    proposalFocus: 'target audience, KPIs, reporting cadence, and test plan',
    riskNote: 'expecting guaranteed results without testing window or clear KPIs',
    rolePrimary: 'growth marketer with relevant channel proof',
    roleSecondary: 'designer or copywriter for creatives',
    milestoneSplit: '30% strategy/setup, 40% execution, 30% reporting and optimization',
  },
];

function normalizeQuestion(value) {
  return String(value || '').trim().toLowerCase();
}

function hasAnyTerm(text, terms) {
  return terms.some((term) => text.includes(term));
}

function detectScenario(text) {
  const normalized = normalizeQuestion(text);
  return SCENARIOS.find((scenario) => hasAnyTerm(normalized, scenario.terms)) || DEFAULT_SCENARIO;
}

function formatBulletBlock(title, items = []) {
  if (!Array.isArray(items) || items.length === 0) {
    return '';
  }

  return `${title}\n- ${items.join('\n- ')}`;
}

function joinSections(sections) {
  return sections.filter(Boolean).join('\n\n');
}

function getUrgencyNote(text) {
  const normalized = normalizeQuestion(text);
  if (hasAnyTerm(normalized, ['urgent', 'asap', 'rush', 'tomorrow', 'today', 'this week', '48 hours'])) {
    return 'Because this sounds urgent, add a 20-30% rush margin or reduce scope before agreeing.';
  }

  return '';
}

function getBudgetResponse(role, scenario, text) {
  const urgencyNote = getUrgencyNote(text);
  const rangeLabel = role === 'client' ? 'budget' : 'quote';
  const rangeValue = role === 'client' ? scenario.clientBudget : scenario.freelancerQuote;

  return {
    text: joinSections([
      `For a standard ${scenario.label}, a realistic ${rangeLabel} is ${rangeValue}.`,
      formatBulletBlock('That range usually assumes', [
        scenario.deliverables.join(', '),
        '2-3 revision rounds',
        'clear content and feedback from the other side',
      ]),
      formatBulletBlock('Use this payment structure', [
        scenario.milestoneSplit,
        'tie each payment to a visible deliverable',
      ]),
      urgencyNote,
      `Main cost drivers: scope changes, extra integrations, speed, and unclear approval flow.`,
    ]),
    quickReplies: [
      `Budget for ${scenario.label}`,
      `Price a ${scenario.label}`,
      'Create milestone payment plan',
    ],
  };
}

function getProposalResponse(role, scenario) {
  if (role === 'client') {
    return {
      text: joinSections([
        `For a ${scenario.label}, ask freelancers to structure proposals around proof and delivery, not generic self-intros.`,
        formatBulletBlock('What a strong proposal should include', [
          `1 line showing they understood the goal`,
          `1 relevant example or result`,
          `a simple plan for ${scenario.proposalFocus}`,
          'one clarifying question before final pricing',
        ]),
        `Fast filter: reject proposals that are long, generic, or ask for a call before showing understanding.`,
      ]),
      quickReplies: ['How to compare proposals', 'Interview questions for freelancer', `Brief for ${scenario.label}`],
    };
  }

  return {
    text: joinSections([
      `For a ${scenario.label}, your proposal should be short, specific, and outcome-first.`,
      formatBulletBlock('Use this structure', [
        `open with the exact result you can deliver`,
        `mention one similar project or measurable proof`,
        `outline how you will handle ${scenario.proposalFocus}`,
        'close with one question that affects scope or timeline',
      ]),
      `Starter line: "I can deliver ${scenario.deliverables[0]} and ${scenario.deliverables[1]} for your ${scenario.label}. I would break it into clear milestones so you can review progress early."`,
      'Target length: 120-170 words.',
    ]),
    quickReplies: [
      `Proposal for ${scenario.label}`,
      'Short proposal version',
      'Proposal closing question ideas',
    ],
  };
}

function getProjectDescriptionResponse(role, scenario) {
  const intro = role === 'client'
    ? `Use a brief like this for a ${scenario.label}.`
    : `If a client wants a ${scenario.label}, these are the details you should push them to define before you quote.`;

  return {
    text: joinSections([
      intro,
      formatBulletBlock('Brief structure', [
        'Goal: what business result should this project create?',
        `Scope: what is included and what is not included?`,
        `Deliverables: ${scenario.deliverables.join(', ')}`,
        `Required skills: ${scenario.skills.join(', ')}`,
        'Timeline: target start date, review dates, final deadline',
        'Success metric: what proves the project is done well?',
      ]),
      `Most important detail to clarify early: ${scenario.riskNote}.`,
    ]),
    quickReplies: [
      `Write a ${scenario.label} brief`,
      `Skills for ${scenario.label}`,
      `Budget for ${scenario.label}`,
    ],
  };
}

function getHiringResponse(role, scenario) {
  const intro = role === 'client'
    ? `For a ${scenario.label}, hire lean first.`
    : `If you are competing for ${scenario.label} work, this is what clients usually want to see.`;

  return {
    text: joinSections([
      intro,
      formatBulletBlock(role === 'client' ? 'Recommended team' : 'What to signal in your profile/proposal', [
        role === 'client' ? `Primary hire: ${scenario.rolePrimary}` : `show proof in ${scenario.label} projects`,
        role === 'client' ? `Secondary support: ${scenario.roleSecondary}` : `explain your process for ${scenario.proposalFocus}`,
        role === 'client' ? `Must-have skills: ${scenario.skills.join(', ')}` : `mention deliverables: ${scenario.deliverables.join(', ')}`,
      ]),
      formatBulletBlock('Screen for these things', [
        'similar shipped work, not just mockups',
        'clear answers on timeline and revision handling',
        'ability to explain tradeoffs in simple language',
      ]),
      `Red flags: ${scenario.riskNote}.`,
    ]),
    quickReplies: [
      `Skills for ${scenario.label}`,
      'How to shortlist freelancers',
      'How to avoid hiring mistakes',
    ],
  };
}

function getProfileResponse(role, scenario) {
  if (role === 'client') {
    return {
      text: joinSections([
        'For client profiles, clarity beats hype.',
        formatBulletBlock('Your profile should quickly show', [
          'what kind of projects you post',
          'typical budget level or engagement style',
          'how you review and communicate',
        ]),
        `Example: "Product-focused client hiring for ${scenario.label} and related digital work. I value clear milestones, fast feedback, and practical execution."`,
        'If you paste your current profile text, I can rewrite it into a stronger version.',
      ]),
      quickReplies: ['Rewrite my client profile', 'Short company profile', 'Professional client bio'],
    };
  }

  return {
    text: joinSections([
      `For a freelancer targeting ${scenario.label} work, your profile should position you around outcome + proof.`,
      formatBulletBlock('Better structure', [
        'Headline: role + niche + result',
        'Summary: who you help, what you deliver, what proof you have',
        'Portfolio: 2-3 projects with before/after or measurable impact',
      ]),
      `Example headline: "${scenario.label.charAt(0).toUpperCase() + scenario.label.slice(1)} specialist delivering ${scenario.deliverables[0]} with clear milestone reviews."`,
      'Remove weak words like passionate, hardworking, and fast learner unless you replace them with proof.',
    ]),
    quickReplies: ['Rewrite my profile', 'Short bio version', 'Headline ideas'],
  };
}

function getGrowthResponse(role, scenario) {
  if (role === 'client') {
    return {
      text: joinSections([
        `To hire faster for a ${scenario.label}, make your post easier to evaluate.`,
        formatBulletBlock('Do this first', [
          `state the outcome and top 3 deliverables`,
          'set a budget range instead of “discuss later”',
          'ask candidates for one similar example and one recommended approach',
        ]),
        'You will get better replies if freelancers can quote against a clear scope.',
      ]),
      quickReplies: ['Write better job post', 'How many freelancers to invite', 'How to compare candidates'],
    };
  }

  return {
    text: joinSections([
      `To win more ${scenario.label} jobs, target clarity instead of volume.`,
      formatBulletBlock('Prioritize jobs that have', [
        'clear scope and visible business goal',
        'few strong competitors or fresh posting time',
        'a buyer who answers questions and gives feedback',
      ]),
      formatBulletBlock('Avoid jobs with', [
        'many features packed into a tiny budget',
        'no deliverables or deadline',
        'generic “need expert asap” posts with no details',
      ]),
      'Best habit: reply within the first hour with a proposal tailored to the project outcome.',
    ]),
    quickReplies: ['Suggest jobs for me', 'How to stand out fast', 'Improve first message'],
  };
}

function getDefaultResponse(role, scenario) {
  return {
    text: joinSections([
      role === 'client'
        ? `I can give a precise answer for your ${scenario.label} if you send project type, scope, deadline, and budget range.`
        : `I can give a precise answer for your ${scenario.label} if you send project type, scope, deadline, and target price.`,
      formatBulletBlock('Good prompts', role === 'client'
        ? [
            `Write a ${scenario.label} brief`,
            `Budget a ${scenario.label} in DZD`,
            `What skills do I need for ${scenario.label}?`,
          ]
        : [
            `Write a proposal for ${scenario.label}`,
            `Price a ${scenario.label} project`,
            'Rewrite my profile for this niche',
          ]),
    ]),
    quickReplies: role === 'client'
      ? [`Write a ${scenario.label} brief`, `Budget for ${scenario.label}`, 'How to hire a developer?']
      : [`Proposal for ${scenario.label}`, `Price a ${scenario.label}`, 'Rewrite my profile'],
  };
}

function createRoleGreeting(role) {
  if (role === 'freelancer') {
    return {
      text: 'Hi, I am your AI Assistant. I give sharper proposal drafts, pricing guidance, and profile positioning for real freelance jobs, not generic tips.',
      quickReplies: [
        'Proposal for landing page',
        'Price a dashboard project',
        'Rewrite my profile',
        'Suggest jobs for me',
      ],
    };
  }

  if (role === 'client') {
    return {
      text: 'Hi, I am your AI Assistant. I can draft clearer project briefs, realistic budgets, and lean hiring plans so you get better freelancer replies.',
      quickReplies: [
        'Write a website brief',
        'Budget for mobile app',
        'What skills do I need?',
        'How to hire a developer?',
      ],
    };
  }

  if (role === 'admin') {
    return {
      text: 'Hi, I am your AI Assistant. I can help with tighter moderation workflows, dispute reduction, and practical platform operations checklists.',
      quickReplies: [
        'Daily admin checklist',
        'How to reduce disputes?',
        'Improve platform trust',
      ],
    };
  }

  return {
    text: 'Hi, I am your AI Assistant. Ask about hiring, budgets, proposals, pricing, or project scoping and I will give a concrete answer.',
    quickReplies: ['How to hire a developer?', 'Write a website brief', 'Price a mobile app'],
  };
}

function buildLocalAssistantResponse(question, role, history = []) {
  const q = normalizeQuestion(question);
  const previousUserPrompt = [...history]
    .reverse()
    .find((item) => item?.sender === 'user' && normalizeQuestion(item.text) !== q);
  const contextualQuestion =
    q.length <= 24 && hasAnyTerm(q, ['shorter', 'rewrite', 'improve', 'better']) && previousUserPrompt
      ? `${normalizeQuestion(previousUserPrompt.text)} ${q}`
      : q;
  const scenario = detectScenario(contextualQuestion);

  if (!contextualQuestion) {
    return {
      text: 'Send one specific question like “price a landing page”, “write a website brief”, or “rewrite my profile for SaaS projects”, and I will make it practical.',
      quickReplies: role === 'client'
        ? ['Write a website brief', 'Budget for dashboard', 'How to hire a developer?']
        : ['Proposal for landing page', 'Rewrite my profile', 'Price a mobile app'],
    };
  }

  if (hasAnyTerm(contextualQuestion, ['proposal', 'bid', 'cover letter'])) {
    return getProposalResponse(role, scenario);
  }

  if (
    hasAnyTerm(contextualQuestion, [
      'project description',
      'job post',
      'brief',
      'scope',
      'requirements',
      'sow',
      'statement of work',
    ])
  ) {
    return getProjectDescriptionResponse(role, scenario);
  }

  if (
    hasAnyTerm(contextualQuestion, ['profile', 'bio', 'headline']) ||
    (hasAnyTerm(contextualQuestion, ['description']) && !hasAnyTerm(contextualQuestion, ['project description', 'job description']))
  ) {
    return getProfileResponse(role, scenario);
  }

  if (hasAnyTerm(contextualQuestion, ['charge', 'rate', 'pricing', 'price', 'quote', 'budget', 'cost'])) {
    return getBudgetResponse(role, scenario, contextualQuestion);
  }

  if (hasAnyTerm(contextualQuestion, ['skills', 'hire', 'developer', 'designer', 'freelancer', 'shortlist', 'interview'])) {
    return getHiringResponse(role, scenario);
  }

  if (hasAnyTerm(contextualQuestion, ['more clients', 'get clients', 'win jobs', 'stand out', 'suggest jobs', 'job', 'project'])) {
    return getGrowthResponse(role, scenario);
  }

  return getDefaultResponse(role, scenario);
}

function buildMessage(id, sender, text, quickReplies = []) {
  return {
    id,
    sender,
    text,
    quickReplies,
    createdAt: new Date().toISOString(),
  };
}

export function AIChatbotAssistant() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState([]);
  const viewportRef = useRef(null);

  const role = useMemo(() => detectRole(location.pathname), [location.pathname]);
  const llmEnabled = isAssistantLLMConfigured();
  const llmProvider = getAssistantProvider();

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(CHAT_STORAGE_KEY) || '[]');
      if (Array.isArray(stored) && stored.length > 0) {
        setMessages(stored.slice(-MAX_STORED_MESSAGES));
        return;
      }
    } catch {
      // Ignore parse errors and fallback to greeting.
    }

    const greeting = createRoleGreeting(role);
    setMessages([buildMessage(Date.now(), 'assistant', greeting.text, greeting.quickReplies)]);
  }, [role]);

  useEffect(() => {
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-MAX_STORED_MESSAGES)));
    } catch {
      // Ignore storage failures.
    }
  }, [messages]);

  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTop = viewportRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const sendMessage = async (rawText) => {
    const text = String(rawText || '').trim();
    if (!text) {
      return;
    }

    const userMessage = buildMessage(Date.now(), 'user', text);
    const nextConversation = [...messages, userMessage].slice(-MAX_STORED_MESSAGES);
    setMessages(nextConversation);
    setInputValue('');
    setIsTyping(true);

    const fallbackReply = buildLocalAssistantResponse(text, role, nextConversation);

    try {
      if (!llmEnabled) {
        throw new Error('Local fallback mode');
      }

      const remoteReply = await queryAssistantLLM({
        messages: nextConversation,
        role,
      });

      setMessages((prev) => [
        ...prev,
        buildMessage(Date.now() + 1, 'assistant', remoteReply.text, fallbackReply.quickReplies || []),
      ].slice(-MAX_STORED_MESSAGES));
      setIsTyping(false);
      return;
    } catch {
      window.setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          buildMessage(Date.now() + 1, 'assistant', fallbackReply.text, fallbackReply.quickReplies || []),
        ].slice(-MAX_STORED_MESSAGES));
        setIsTyping(false);
      }, 320);
    }
  };

  const resetConversation = () => {
    const greeting = createRoleGreeting(role);
    const resetMessage = buildMessage(Date.now(), 'assistant', greeting.text, greeting.quickReplies);
    setMessages([resetMessage]);
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify([resetMessage]));
    } catch {
      // Ignore storage errors.
    }
  };

  const panelClass = `ai-chatbot-panel ${isOpen ? 'open' : ''}`;

  return (
    <>
      <button
        type="button"
        className="ai-chatbot-fab"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open AI assistant"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      <section className={panelClass} aria-label="AI assistant chat panel">
        <header className="ai-chatbot-header">
          <div className="ai-chatbot-title-wrap">
            <div className="ai-chatbot-icon-wrap">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <p className="ai-chatbot-title">AI Assistant</p>
              <p className="ai-chatbot-subtitle">
                {role === 'client' ? 'Client Guidance' : role === 'freelancer' ? 'Freelancer Guidance' : 'Platform Guidance'}
                {' · '}
                {llmEnabled ? `Live ${llmProvider.toUpperCase()}` : 'Local Mode'}
              </p>
            </div>
          </div>
          <div className="ai-chatbot-header-actions">
            <button type="button" className="ai-chatbot-reset" onClick={resetConversation}>
              Reset
            </button>
            <button
              type="button"
              className="ai-chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close AI assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        <div className="ai-chatbot-body" ref={viewportRef}>
          {messages.map((message) => (
            <div key={message.id} className={`ai-chatbot-row ${message.sender === 'user' ? 'user' : 'assistant'}`}>
              <div className={`ai-chatbot-bubble ${message.sender === 'user' ? 'user' : 'assistant'}`}>
                {message.text}
              </div>
              {message.sender === 'assistant' && Array.isArray(message.quickReplies) && message.quickReplies.length > 0 && (
                <div className="ai-chatbot-quick-replies">
                  {message.quickReplies.slice(0, 3).map((item) => (
                    <button
                      key={`${message.id}-${item}`}
                      type="button"
                      className="ai-chatbot-quick-reply"
                      onClick={() => sendMessage(item)}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="ai-chatbot-row assistant">
              <div className="ai-chatbot-bubble assistant ai-chatbot-typing">
                <span />
                <span />
                <span />
              </div>
            </div>
          )}
        </div>

        <footer className="ai-chatbot-footer">
          <div className="ai-chatbot-input-wrap">
            <input
              type="text"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  sendMessage(inputValue);
                }
              }}
              placeholder="Ask your assistant..."
              className="ai-chatbot-input"
            />
            <button
              type="button"
              className="ai-chatbot-send"
              onClick={() => sendMessage(inputValue)}
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </footer>
      </section>
    </>
  );
}

export default AIChatbotAssistant;
