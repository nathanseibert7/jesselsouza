import test from 'node:test';
import assert from 'node:assert/strict';
import {
  sanitizePhoneNumber,
  validateContactForm,
  buildWhatsAppLink,
} from './contact.js';

test('sanitizePhoneNumber formats phone numbers with country code 55', () => {
  assert.equal(sanitizePhoneNumber('(51) 99543-1799'), '5551995431799');
  assert.equal(sanitizePhoneNumber('51995431799'), '5551995431799');
  assert.equal(sanitizePhoneNumber('5551995431799'), '5551995431799');
  assert.equal(sanitizePhoneNumber(''), '');
});

test('validateContactForm validates required fields correctly', () => {
  const invalidResult = validateContactForm({
    name: '',
    phone: '',
    courseInterest: '',
  });
  assert.equal(invalidResult.isValid, false);
  assert.ok(invalidResult.errors.name);
  assert.ok(invalidResult.errors.phone);
  assert.ok(invalidResult.errors.courseInterest);

  const validResult = validateContactForm({
    name: 'Mariana Lima',
    phone: '51995431799',
    courseInterest: 'Canto & Expressão Vocal',
  });
  assert.equal(validResult.isValid, true);
  assert.equal(Object.keys(validResult.errors).length, 0);
});

test('buildWhatsAppLink generates encoded URL with details', () => {
  const defaultUrl = buildWhatsAppLink('(51) 99543-1799');
  assert.ok(defaultUrl.startsWith('https://wa.me/5551995431799?text='));

  const customUrl = buildWhatsAppLink('51995431799', {
    name: 'Carlos Rocha',
    courseInterest: 'Piano Harmônico',
    experienceLevel: 'Iniciante',
    notes: 'Quero aprender a tocar enquanto canto',
  });
  assert.ok(customUrl.includes('Carlos%20Rocha'));
  assert.ok(customUrl.includes('Piano%20Harm%C3%B4nico'));
  assert.ok(customUrl.includes('Iniciante'));
});
