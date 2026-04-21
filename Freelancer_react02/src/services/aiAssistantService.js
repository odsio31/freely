const DEFAULT_OPENAI_BASE_URL = 'https://api.openai.com/v1';
const DEFAULT_OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

function getEnv(name) {
  const value = import.meta.env?.[name];
  return typeof value === 'string' ? value.trim() : '';
}

function normalizeProvider() {
  const explicitProvider = getEnv('VITE_LLM_PROVIDER').toLowerCase();
  if (explicitProvider) {
    return explicitProvider;
  }

  if (getEnv('VITE_OPENROUTER_API_KEY')) {
    return 'openrouter';
  }

  if (getEnv('VITE_OPENAI_API_KEY')) {
    return 'openai';
  }

  if (getEnv('VITE_AZURE_OPENAI_API_KEY')) {
    return 'azure';
  }

  if (getEnv('VITE_LLM_ENDPOINT') && getEnv('VITE_LLM_API_KEY')) {
    return 'custom';
  }

  return 'local';
}

function roleSystemPrompt(role) {
  const baseRules = [
    'You are Freely AI Assistant for a freelancer/client marketplace platform.',
    'Give precise, commercially useful guidance instead of generic motivation.',
    'Start with the direct answer in the first sentence.',
    'Keep the tone concise, practical, and professional.',
    'Avoid markdown tables.',
    'When details are missing, make 1-2 reasonable assumptions, state them briefly, and continue.',
    'When the user asks for writing help, return ready-to-use copy, not just advice about copy.',
    'When giving pricing or budget, include assumptions, a realistic range, and a milestone suggestion.',
    'Use short sections or bullets when helpful.',
    'Default to 90-170 words unless the user asks for a deeper answer.',
  ];

  if (role === 'freelancer') {
    return [
      ...baseRules,
      'Focus on proposals, winning clients, portfolio optimization, job selection, and pricing strategy for freelancers.',
      'Help the freelancer sound credible, specific, and easy to hire.',
    ].join(' ');
  }

  if (role === 'client') {
    return [
      ...baseRules,
      'Focus on project scoping, hiring process, budget estimates, and skill requirements for clients.',
      'Help the client reduce ambiguity, hire lean, and define deliverables clearly.',
    ].join(' ');
  }

  if (role === 'admin') {
    return [
      ...baseRules,
      'Focus on platform operations, trust, moderation, and process optimization for admins.',
      'Prefer concrete process improvements, guardrails, and measurable next steps.',
    ].join(' ');
  }

  return [
    ...baseRules,
    'Provide general marketplace guidance for both freelancers and clients.',
  ].join(' ');
}

function toOpenAIMessages(messages, role) {
  const history = Array.isArray(messages) ? messages : [];
  const clippedHistory = history.slice(-12);

  const mapped = clippedHistory
    .filter((item) => item && (item.sender === 'user' || item.sender === 'assistant'))
    .map((item) => ({
      role: item.sender === 'assistant' ? 'assistant' : 'user',
      content: String(item.text || '').trim(),
    }))
    .filter((entry) => entry.content.length > 0);

  return [{ role: 'system', content: roleSystemPrompt(role) }, ...mapped];
}

function extractAssistantText(payload) {
  const content = payload?.choices?.[0]?.message?.content;

  if (typeof content === 'string') {
    return content.trim();
  }

  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (typeof part === 'string') {
          return part;
        }
        if (part?.type === 'text') {
          return part.text || '';
        }
        return '';
      })
      .join('\n')
      .trim();
  }

  return '';
}

function buildOpenAIRequest(messages, role) {
  const apiKey = getEnv('VITE_OPENAI_API_KEY');
  if (!apiKey) {
    return null;
  }

  const baseUrl = getEnv('VITE_OPENAI_BASE_URL') || DEFAULT_OPENAI_BASE_URL;
  const model = getEnv('VITE_OPENAI_MODEL') || 'gpt-4o-mini';

  return {
    url: `${baseUrl.replace(/\/$/, '')}/chat/completions`,
    options: {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: toOpenAIMessages(messages, role),
        temperature: 0.35,
      }),
    },
  };
}

function buildOpenRouterRequest(messages, role) {
  const apiKey = getEnv('VITE_OPENROUTER_API_KEY');
  if (!apiKey) {
    return null;
  }

  const model = getEnv('VITE_OPENROUTER_MODEL') || 'openai/gpt-4o-mini';
  const appUrl = getEnv('VITE_APP_URL') || window.location.origin;
  const appName = getEnv('VITE_APP_NAME') || 'Freely Platform';

  return {
    url: DEFAULT_OPENROUTER_URL,
    options: {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        'HTTP-Referer': appUrl,
        'X-Title': appName,
      },
      body: JSON.stringify({
        model,
        messages: toOpenAIMessages(messages, role),
        temperature: 0.35,
      }),
    },
  };
}

function buildAzureRequest(messages, role) {
  const endpoint = getEnv('VITE_AZURE_OPENAI_ENDPOINT');
  const apiKey = getEnv('VITE_AZURE_OPENAI_API_KEY');
  const deployment = getEnv('VITE_AZURE_OPENAI_DEPLOYMENT');
  const apiVersion = getEnv('VITE_AZURE_OPENAI_API_VERSION') || '2024-02-15-preview';

  if (!endpoint || !apiKey || !deployment) {
    return null;
  }

  const cleanedEndpoint = endpoint.replace(/\/$/, '');

  return {
    url: `${cleanedEndpoint}/openai/deployments/${deployment}/chat/completions?api-version=${encodeURIComponent(apiVersion)}`,
    options: {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify({
        messages: toOpenAIMessages(messages, role),
        temperature: 0.35,
      }),
    },
  };
}

function buildCustomRequest(messages, role) {
  const endpoint = getEnv('VITE_LLM_ENDPOINT');
  const apiKey = getEnv('VITE_LLM_API_KEY');
  const model = getEnv('VITE_LLM_MODEL') || '';

  if (!endpoint || !apiKey) {
    return null;
  }

  const body = {
    messages: toOpenAIMessages(messages, role),
    temperature: 0.35,
  };

  if (model) {
    body.model = model;
  }

  return {
    url: endpoint,
    options: {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
    },
  };
}

function buildProviderRequest(provider, messages, role) {
  if (provider === 'openrouter') {
    return buildOpenRouterRequest(messages, role);
  }

  if (provider === 'openai') {
    return buildOpenAIRequest(messages, role);
  }

  if (provider === 'azure') {
    return buildAzureRequest(messages, role);
  }

  if (provider === 'custom') {
    return buildCustomRequest(messages, role);
  }

  return null;
}

export function getAssistantProvider() {
  return normalizeProvider();
}

export function isAssistantLLMConfigured() {
  return getAssistantProvider() !== 'local';
}

export async function queryAssistantLLM({ messages, role }) {
  const provider = getAssistantProvider();
  const request = buildProviderRequest(provider, messages, role);

  if (!request) {
    throw new Error('LLM endpoint is not configured.');
  }

  const response = await fetch(request.url, request.options);
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`LLM request failed: ${response.status} ${text}`);
  }

  const payload = await response.json();
  const text = extractAssistantText(payload);

  if (!text) {
    throw new Error('LLM returned an empty response.');
  }

  return { text, provider };
}
