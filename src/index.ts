#!/usr/bin/env -S node --loader tsx
// Shebang: Use tsx loader to run TypeScript directly

// ========================================
// Pi Minimal Console Chat - PEDAGOGY EDITION (Full TS Fix)
// ========================================
// Latest: model str → {provider, modelId} obj (TS Model<Api>).

import * as readline from 'readline';
// Import readline for CLI input/output
import { stream, complete, getModel, getEnvApiKey } from '@mariozechner/pi-ai';
// Import stream function and getModel utility from pi-ai library
import type { Model, Api, Context, Message, UserMessage, AssistantMessage } from '@mariozechner/pi-ai';
// Import necessary types for type safety

// Parse CLI model str (e.g. 'xai/grok-4-fast-reasoning') → Model obj.
function parseModel(modelStr: string): Model<Api> {
  const parts = modelStr.split('/');
  // Split model string by '/' to separate provider and model ID
  const provider = parts[0];
  // First part is provider (e.g., 'xai')
  const modelId = parts.slice(1).join('/') || modelStr;
  // Remaining parts joined back as model ID, fallback to full string if no '/'
  return getModel(provider as any, modelId as any);
  // Retrieve the full Model object from pi-ai's registry using provider and model ID
}

const modelStr = process.argv[2] || 'xai/grok-4-fast-non-reasoning';
// Get model string from command line argument, default to 'xai/grok-4-fast-reasoning'
const model = parseModel(modelStr);
// Parse the model string into a proper Model object

// Check for API key
const apiKey = getEnvApiKey(model.provider);
if (!apiKey) {
  console.error(`Error: API key not found for provider '${model.provider}'. Please set the environment variable (e.g., ${model.provider.toUpperCase()}_API_KEY).`);
  process.exit(1);
}

console.log(`Using model: ${model.provider}/${model.id}`);

// Test the API with a simple call
try {
  const testContext: Context = { messages: [{ role: 'user', content: 'Say hello', timestamp: Date.now() } as UserMessage] };
  const testResponse = await complete(model, testContext);
  console.log('API test successful');
} catch (testErr) {
  const error = testErr as any;
  console.error('API test failed:', error.message || error);
  if (error.response) console.error('Response status:', error.response.status);
  process.exit(1);
}
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: true
});
// Create readline interface for interactive CLI input/output

let messages: Message[] = [];
// Array to store conversation history as proper Message objects

console.log(`Pi Minimal Chat (${modelStr})
Ctrl+C to exit.`);
// Display startup message with model info and exit instruction

async function askQuestion(): Promise<string> {
  // Function to asynchronously prompt user for input
  return new Promise((resolve) => {
    rl.question('You: ', resolve);
    // Prompt with 'You: ' and resolve promise with user's input
  });
}

async function chat() {
  // Main chat loop function
  try {
    const input = await askQuestion();
    // Wait for user input
    if (input.trim() === 'exit') process.exit(0);
    // Exit if user types 'exit'

    messages.push({ role: 'user', content: input, timestamp: Date.now() } as UserMessage);
    // Add user's message to history with proper UserMessage structure

    const context: Context = { messages };
    // Create context object containing message history

    console.log('AI: ');
    // Indicate AI response start
    const s = stream(model, context);
    // Initiate streaming response from AI model
    for await (const event of s) {
      // Iterate over streaming events
      if (event.type === 'text_delta') {
        const delta = event.delta ?? '';
        // Get text delta from event
        process.stdout.write(delta, 'utf8');
        // Write delta to stdout without newline
      } else if (event.type === 'done') {
        console.log();
        // Print newline after response complete
        messages.push(event.message);
        // Add AI's complete message to history
        break;
        // Exit event loop
      }
    }

    chat();
    // Recursively call chat for next interaction
  } catch (err) {
    const error = err as any;
    console.error('Error:', error.message || error);
    if (error.response) console.error('Response status:', error.response.status, 'Data:', error.response.data);
    // Log any errors
    chat();
    // Continue chat loop despite error
  }
}

process.on('SIGINT', () => {
  // Handle Ctrl+C interrupt signal
  console.log('\\nBye!');
  // Print goodbye message
  process.exit(0);
  // Exit cleanly
});

chat();
// Start the chat loop
