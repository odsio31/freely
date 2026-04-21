# AI Assistant LLM Setup

This project now supports real LLM calls in the floating AI chatbot.

## Supported providers

- OpenAI
- Azure OpenAI
- OpenRouter
- Custom OpenAI-compatible endpoint

## 1) Create a `.env` file in project root

Use one provider block at a time.

### OpenAI

```env
VITE_LLM_PROVIDER=openai
VITE_OPENAI_API_KEY=your_openai_api_key
VITE_OPENAI_MODEL=gpt-4o-mini
# Optional
VITE_OPENAI_BASE_URL=https://api.openai.com/v1
```

### Azure OpenAI

```env
VITE_LLM_PROVIDER=azure
VITE_AZURE_OPENAI_ENDPOINT=https://YOUR_RESOURCE_NAME.openai.azure.com
VITE_AZURE_OPENAI_API_KEY=your_azure_api_key
VITE_AZURE_OPENAI_DEPLOYMENT=your_model_deployment_name
# Optional
VITE_AZURE_OPENAI_API_VERSION=2024-02-15-preview
```

### OpenRouter

```env
VITE_LLM_PROVIDER=openrouter
VITE_OPENROUTER_API_KEY=your_openrouter_api_key
VITE_OPENROUTER_MODEL=openai/gpt-4o-mini
# Optional
VITE_APP_URL=http://localhost:5173
VITE_APP_NAME=Freely Platform
```

### Custom endpoint

```env
VITE_LLM_PROVIDER=custom
VITE_LLM_ENDPOINT=https://your-endpoint.com/v1/chat/completions
VITE_LLM_API_KEY=your_api_key
# Optional
VITE_LLM_MODEL=gpt-4o-mini
```

## 2) Restart dev server

After changing `.env`, restart Vite so new variables are loaded.

## Notes

- If no provider is configured, the chatbot uses built-in local fallback responses.
- For production, use a backend proxy instead of exposing provider keys in the browser.
