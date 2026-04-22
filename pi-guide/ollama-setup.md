# Local LLM with Ollama and ollama-cloud

This guide covers setting up pi to use local large language models via Ollama, including integration with ollama-cloud for cloud-synced model management.

## Overview

Running LLMs locally gives you:
- **Privacy** - Data never leaves your machine
- **Cost savings** - No API usage fees
- **Offline capability** - Work without internet
- **Customization** - Fine-tune and run any model

## Ollama Setup

### Installation

```bash
# macOS/Linux
curl -fsSL https://ollama.com/install.sh | sh

# Windows (via PowerShell)
iwr https://ollama.com/install.ps1 -useb | iex

# Or via package manager (macOS)
brew install ollama
```

### Running Ollama

```bash
# Start the Ollama server (runs in background)
ollama serve

# Check if it's running
ollama list
```

### Downloading Models

```bash
# Pull a model (e.g., Llama 3)
ollama pull llama3

# Pull a specific version
ollama pull llama3:70b

# List available models
ollama list
```

### Common Models

| Model | Command | Memory | Best For |
|-------|---------|--------|----------|
| Llama 3.2 3B | `ollama pull llama3.2:3b` | ~2GB | Quick tasks |
| Llama 3.2 7B | `ollama pull llama3.2:7b` | ~4GB | General use |
| Llama 3.2 70B | `ollama pull llama3.2:70b` | ~40GB | Complex reasoning |
| Phi-4 14B | `ollama pull phi4:14b` | ~9GB | Efficient |
| Mistral 7B | `ollama pull mistral` | ~4GB | Balanced |
| Qwen 2.5 7B | `ollama pull qwen2.5:7b` | ~5GB | Code generation |
| Codestral | `ollama pull codestral` | ~7GB | Code-specific |

### Model Management

```bash
# Remove a model
ollama rm llama3

# Copy a model (for customization)
ollama cp llama3 my-llama-finetuned

# Show model info
ollama show llama3
```

## Pi Configuration

### Basic Ollama Provider

Create `~/.pi/agent/models.json`:

```json
{
  "providers": {
    "ollama": {
      "baseUrl": "http://localhost:11434/v1",
      "apiKey": "ollama",
      "api": "openai-completions",
      "models": [
        {
          "id": "llama3.2:7b",
          "name": "Llama 3.2 7B",
          "contextWindow": 8192
        },
        {
          "id": "codestral",
          "name": "Codestral",
          "contextWindow": 32768
        }
      ]
    }
  }
}
```

### Models with Vision Support

```json
{
  "providers": {
    "ollama-vision": {
      "baseUrl": "http://localhost:11434/v1",
      "apiKey": "ollama",
      "api": "openai-completions",
      "models": [
        {
          "id": "llava",
          "name": "LLaVA (Vision)",
          "contextWindow": 4096,
          "input": ["text", "image"]
        }
      ]
    }
  }
}
```

### Thinking Model Support

For reasoning models (if available locally):

```json
{
  "providers": {
    "ollama-reasoning": {
      "baseUrl": "http://localhost:11434/v1",
      "apiKey": "ollama",
      "api": "openai-completions",
      "models": [
        {
          "id": "deepseek-r1:7b",
          "name": "DeepSeek R1 7B",
          "reasoning": true,
          "contextWindow": 16384
        }
      ]
    }
  }
}
```

## ollama-cloud Integration

[ollama-cloud](https://ollama.cloud) provides cloud-synced model management and deployment.

### Features

- **Cloud model registry** - Access models from any device
- **Sync settings** - Keep configurations consistent
- **Team sharing** - Share model configurations with colleagues

### Setup

1. Create account at [ollama.cloud](https://ollama.cloud)
2. Install ollama-cloud CLI (if available)
3. Login and sync your model preferences

### Configuration

After setting up ollama-cloud, your model configurations can be synced across devices.

## Fine-tuning Models

### Custom Model Files

Create a `Modelfile` for customization:

```
FROM llama3.2:7b

# Set parameters
PARAMETER temperature 0.7
PARAMETER top_p 0.9

# Set system message
SYSTEM """
You are a helpful coding assistant with expertise in Python.
"""

# Use a template
TEMPLATE """
{{ if .System }}{{ .System }}

{{ end }}{{ if .Prompt }}User: {{ .Prompt }}

{{ end }}Assistant: {{ .Response }}
"""
```

### Build Custom Model

```bash
ollama create my-coder --file Modelfile
```

### Use in Pi

```json
{
  "providers": {
    "ollama": {
      "models": [
        {
          "id": "my-coder",
          "name": "My Custom Coder",
          "contextWindow": 8192
        }
      ]
    }
  }
}
```

## Performance Tips

### GPU Acceleration

Ollama uses GPU automatically if available:

```bash
# Check GPU usage
ollama list

# Verify GPU is being used
nvidia-smi  # NVIDIA
# or
system_profiler SPDisplaysDataType  # macOS
```

### Model Size Guidelines

| RAM | Recommended Model |
|-----|------------------|
| 8GB | 3B-7B parameter models |
| 16GB | 7B-14B parameter models |
| 32GB+ | 14B-70B parameter models |

### Context Length

Reduce context window for slower models:

```json
{
  "id": "llama3.2:7b",
  "contextWindow": 4096
}
```

## Troubleshooting

### Connection Refused

```bash
# Ensure Ollama is running
ollama serve

# Test connection
curl http://localhost:11434/v1/models
```

### Slow Responses

- Use a smaller model for quick tasks
- Enable GPU acceleration
- Reduce context window
- Check system resources with `htop` or Activity Monitor

### Model Not Found

```bash
# Pull the model again
ollama pull llama3.2:7b

# Check available models
ollama list
```

### Memory Issues

```bash
# Check running models
ollama ps

# Stop unused models
ollama stop <model-name>
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `OLLAMA_HOST` | Server host (default: 127.0.0.1:11434) |
| `OLLAMA_MODELS` | Model directory |
| `OLLAMA_KEEP_ALIVE` | Model load duration |

Example:

```bash
export OLLAMA_HOST=0.0.0.0:11434
export OLLAMA_KEEP_ALIVE=5m
```

## Security Notes

- Ollama server binds to localhost by default
- For network access, use authentication or VPN
- Local models run without sandboxing by default
- Keep Ollama updated for security patches