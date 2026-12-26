import 'server-only';
import Anthropic from '@anthropic-ai/sdk';

export function createAnthropicClient() {
  return new Anthropic({
    baseURL: 'https://app.purpleschool.ru/api-v2/public/ai-proxy/anthropic',
    apiKey: process.env.API_KEY_AGENT,
    defaultHeaders: {
      'x-api-key': process.env.API_KEY_AGENT,
    },
  });
}
