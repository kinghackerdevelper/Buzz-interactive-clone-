import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CHAT_AVATAR_PATH,
  CHAT_STEPS,
  GROW_BUSINESS_OPTION,
  JOB_BUZZ_OPTION,
  buildBotMessagesForStep,
  createInitialChatSessionState,
  mapChatServicesToInterests,
  resolveNextChatStep,
  validateChatInput,
} from './chatWidget';

test('uses local chat avatar asset and matches live greeting choices', () => {
  assert.equal(CHAT_AVATAR_PATH, '/official/images/chat-avatar.png');
  const greeting = CHAT_STEPS['greeting-choice'];
  assert.deepEqual(greeting.options, [GROW_BUSINESS_OPTION, JOB_BUZZ_OPTION]);
});

test('branching resolves Grow my Business to name and Job at Buzz to job-links', () => {
  assert.equal(resolveNextChatStep('greeting-choice', GROW_BUSINESS_OPTION), 'name');
  assert.equal(resolveNextChatStep('greeting-choice', JOB_BUZZ_OPTION), 'job-links');
});

test('business inquiry step sequence walks cleanly to thank-you', () => {
  const expectedOrder = [
    'name',
    'phone',
    'email',
    'company',
    'designation',
    'services',
    'budget',
    'brief',
    'hear-about',
    'thank-you',
  ] as const;

  let current = resolveNextChatStep('greeting-choice', GROW_BUSINESS_OPTION);
  for (let i = 0; i < expectedOrder.length; i++) {
    assert.equal(current, expectedOrder[i]);
    if (i < expectedOrder.length - 1) {
      current = resolveNextChatStep(current);
    }
  }
});

test('validateChatInput rejects empty responses, invalid phones, and invalid emails', () => {
  assert.equal(validateChatInput('name', '   ').valid, false);
  assert.equal(validateChatInput('name', 'Alex').valid, true);

  const badPhone = validateChatInput('phone', 'abc');
  assert.equal(badPhone.valid, false);
  assert.equal(badPhone.error, 'Invalid phone number');
  assert.equal(validateChatInput('phone', '+92 349 1466556').valid, true);

  const badEmail = validateChatInput('email', 'not-an-email');
  assert.equal(badEmail.valid, false);
  assert.equal(badEmail.error, 'Please enter a valid email address');
  assert.equal(validateChatInput('email', 'alex@example.com').valid, true);

  const skippedBrief = validateChatInput('brief', '');
  assert.equal(skippedBrief.valid, true);
  assert.equal(skippedBrief.value, 'Skipped');
});

test('buildBotMessagesForStep constructs initial greeting and completion reassurance', () => {
  const start = buildBotMessagesForStep('greeting-choice', 'g');
  assert.equal(start.length, 1);
  assert.equal(start[0].text, 'Hi! Lets Chat 😀');
  assert.equal(start[0].isFirstInGroup, true);

  const hearAbout = buildBotMessagesForStep('hear-about', 'h');
  assert.equal(hearAbout.length, 2);
  assert.equal(hearAbout[0].isFirstInGroup, true);
  assert.equal(hearAbout[1].isFirstInGroup, false);
});

test('mapChatServicesToInterests converts selected chat services into form interests', () => {
  const interests = mapChatServicesToInterests([
    'Website / Ecommerce',
    'Web / Mobile App',
    'Branding / Logo',
    'Search Engine Optimization (SEO)',
  ]);
  assert.deepEqual(
    interests.sort(),
    ['Mobile App', 'SEO', 'UI/UX', 'Web App', 'Website'].sort()
  );
});

test('createInitialChatSessionState returns fresh isolated state for chat restart', () => {
  const first = createInitialChatSessionState();
  first.leadData.name = 'Mutated';
  first.leadData.services.push('Website / Ecommerce');
  first.selectedMultiServices.push('Website / Ecommerce');

  const restarted = createInitialChatSessionState();
  assert.equal(restarted.currentStep, 'greeting-choice');
  assert.equal(restarted.isTyping, false);
  assert.equal(restarted.inputValue, '');
  assert.equal(restarted.inputError, null);
  assert.deepEqual(restarted.selectedMultiServices, []);
  assert.equal(restarted.leadData.name, '');
  assert.deepEqual(restarted.leadData.services, []);
  assert.equal(restarted.messages.length, 1);
  assert.equal(restarted.messages[0].text, 'Hi! Lets Chat 😀');
});
