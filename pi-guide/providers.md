# Providers & Models

Pi supports 15+ providers with hundreds of models.

## Built-in Providers

### Subscription (OAuth)

| Provider | Description |
|----------|-------------|
| Claude Pro/Max | Anthropic's Claude models |
| ChatGPT Plus/Pro | OpenAI's GPT models (Codex) |
| GitHub Copilot | GitHub's AI assistant |
| Google Gemini CLI | Google Cloud Code Assist |
| Google Antigravity | Sandbox with Gemini 3, Claude, GPT-OSS |

Use `/login` to authenticate with subscriptions.

### API Key Providers

| Provider | Env Variable |
|----------|--------------|
| Anthropic | `ANTHROPIC_API_KEY` |
| OpenAI | `OPENAI_API_KEY` |
| Azure OpenAI | `AZURE_OPENAI_API_KEY` |
| Google Gemini | `GEMINI_API_KEY` |
| Amazon Bedrock | AWS credentials |
| Mistral | `MISTRAL_API_KEY` |
| Groq | `GROQ_API_KEY` |
| Cerebras | `CEREBRAS_API_KEY` |
| xAI | `XAI_API_KEY` |
| OpenRouter | `OPENROUTER_API_KEY` |
| Hugging Face | `HF_TOKEN` |
| Fireworks | `FIREWORKS_API_KEY` |
| Kimi For Coding | `KIMI_API_KEY` |
| MiniMax | `MINIMAX_API_KEY` |

## Selecting Models

### Interactive Mode

- Type `/model` to open the model selector
- Use `Ctrl+L` as a shortcut

### Model Cycling

- `Ctrl+P` / `Shift+Ctrl+P` cycles through your favorites
- Configure scoped models with `/scoped-models`

### Command Line

```bash
# Provider and model separately
pi --provider anthropic --model sonnet

# Provider prefix (shorthand)
pi --model anthropic/claude-sonnet-4

# Thinking level shorthand
pi --model sonnet:high
```

### Thinking Levels

| Level | Description |
|-------|-------------|
| `off` | No extended thinking |
| `low` | Light thinking |
| `medium` | Balanced |
| `high` | Deep reasoning |

## Custom Providers

### Via models.json

Add Ollama, LM Studio, or vLLM to `~/.pi/agent/models.json`:

```json
{
  "providers": {
    "ollama": {
      "baseUrl": "http://localhost:11434/v1",
      "apiKey": "ollama",
      "api": "openai-completions",
      "models": [
        {
          "id": "llama3",
          "name": "Llama 3",
          "contextWindow": 8192
        }
      ]
    }
  }
}
```

### Via Extensions

For custom APIs or OAuth flows, create an extension:

```typescript
pi.registerProvider("my-proxy", {
  baseUrl: "https://proxy.example.com",
  apiKey: "API_KEY",
  api: "anthropic-messages",
  models: [...]
});
```

## Auth File

Store credentials in `~/.pi/agent/auth.json`:

```json
{
  "anthropic": { "type": "api_key", "key": "sk-ant-..." },
  "openai": { "type": "api_key", "key": "sk-..." }
}
```

Key formats:
- **Literal:** `"key": "sk-..."`
- **Environment variable:** `"key": "ENV_VAR_NAME"`
- **Shell command:** `"key": "!security find-generic-password -ws 'key'"`

## Cloud Provider Setup

### Azure OpenAI

```bash
export AZURE_OPENAI_API_KEY=your-key
export AZURE_OPENAI_BASE_URL=https://your-resource.openai.azure.com
```

### Amazon Bedrock

```bash
# Option 1: AWS Profile
export AWS_PROFILE=your-profile

# Option 2: IAM Keys
export AWS_ACCESS_KEY_ID=AKIA...
export AWS_SECRET_ACCESS_KEY=...
```

### Google Vertex AI

```bash
gcloud auth application-default login
export GOOGLE_CLOUD_PROJECT=your-project
export GOOGLE_CLOUD_LOCATION=us-central1
```

## List Available Models

```bash
pi --list-models
pi --list-models anthropic  # Filter by provider
```