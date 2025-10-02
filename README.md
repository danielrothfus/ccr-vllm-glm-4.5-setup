# vLLM GLM 4.5 Setup with Claude Code Router

This configuration for Claude Code Router enables connection to GLM-4.5 models with controllable reasoning capabilities through a model aliasing approach.
It's been tested with GLM-4.5-Air (though other 4.5/4.6 models should work as well), Claude Code v2.0.1, [musistudio/claude-code-router](https://github.com/musistudio/claude-code-router) v1.0.53, and vLLM at commit [11aafd988](https://github.com/vllm-project/vllm/commit/11aafd988661235cf8672d2065e5594b33ddec8d).

> [!WARNING]
> This vLLM commit contains an essential reasoning parser fix and is not in vLLM v0.10.2!

## How It Works

The setup creates a fake model named `glm-4.5-air-no-thinking` that uses a custom transformer ([`glm-4.5-air-disable-thinking-transformer.js`](glm-4.5-air-disable-thinking-transformer.js)).
This transformer:

1. Injects `enable_thinking: false` into requests sent to vLLM
2. Resets the model of the request to the real model name

Requests to the (real) reasoning model don't need a transformer; reasoning is enabled by default.

> [!NOTE]
> In my experience, GLM will often omit thinking for simple queries even if thinking mode is on, but it reliably follows explicit instructions to think about the request.
> (e.g. "think hard about", "ultrathink")
> I am not yet sure if this is the intended behavior.

## Setup Instructions

1. Replace `/path/to/your/glm-4.5-air-disable-thinking-transformer.js` in [`config.json`](config.json) with the actual path to the transformer file on your system.
2. Update Model Names
   1. Edit [`config.json`](config.json) and update all instances of `"glm-4.5-air"` to match the name of your GLM 4.5 model as served by vLLM.
   2. Update the model name in [`glm-4.5-air-disable-thinking-transformer.js:13`](glm-4.5-air-disable-thinking-transformer.js#L13) to match your vLLM model name.
