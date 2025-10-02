class DisableThinkingTransformer {
  constructor() {
    this.name = "glm-4.5-air-disable-thinking";
  }

  async transformRequestIn(request) {
    // For more information about GLM-4.5 parameters, see https://github.com/zai-org/GLM-4.5?tab=readme-ov-file#request-parameter-instructions
    request.chat_template_kwargs = {
      enable_thinking: false,
    };

    // Override model name to match the actual model name hosted by vLLM
    request.model = "glm-4.5-air";

    return request;
  }
}

module.exports = DisableThinkingTransformer;
