const test = require('node:test');
const assert = require('node:assert/strict');
const { getFeedback } = require('./feedback');

/*
Jag vill testa både vanliga fall och viktiga specialfall.

Det viktigaste är att kontrollera:
- när en bokstav är på rätt plats
- när en bokstav finns men ligger fel
- när en bokstav inte finns alls
- hur dubbla bokstäver hanteras
- att funktionen säger ifrån om orden har olika längd

På så sätt blir testerna tillräckligt breda och visar att funktionen följer reglerna.
*/

test('ger correct på alla bokstäver när ordet är helt rätt', () => {
  const actual = getFeedback('CYKLA', 'CYKLA');

  const expected = [
    { letter: 'C', result: 'correct' },
    { letter: 'Y', result: 'correct' },
    { letter: 'K', result: 'correct' },
    { letter: 'L', result: 'correct' },
    { letter: 'A', result: 'correct' }
  ];

  assert.deepEqual(actual, expected);
});

test('hanterar exemplet i uppgiften korrekt', () => {
  const actual = getFeedback('HALLÅ', 'CYKLA');

  const expected = [
    { letter: 'H', result: 'incorrect' },
    { letter: 'A', result: 'misplaced' },
    { letter: 'L', result: 'incorrect' },
    { letter: 'L', result: 'correct' },
    { letter: 'Å', result: 'incorrect' }
  ];

  assert.deepEqual(actual, expected);
});

test('ger misplaced när bokstaven finns men ligger på fel plats', () => {
  const actual = getFeedback('LAMPA', 'PALMA');

  const expected = [
    { letter: 'L', result: 'misplaced' },
    { letter: 'A', result: 'correct' },
    { letter: 'M', result: 'misplaced' },
    { letter: 'P', result: 'misplaced' },
    { letter: 'A', result: 'correct' }
  ];

  assert.deepEqual(actual, expected);
});

test('ger incorrect när bokstaven inte finns i det hemliga ordet', () => {
  const actual = getFeedback('BORDE', 'CYKLA');

  const expected = [
    { letter: 'B', result: 'incorrect' },
    { letter: 'O', result: 'incorrect' },
    { letter: 'R', result: 'incorrect' },
    { letter: 'D', result: 'incorrect' },
    { letter: 'E', result: 'incorrect' }
  ];

  assert.deepEqual(actual, expected);
});

test('kastar fel om orden har olika längd', () => {
  assert.throws(() => {
    getFeedback('KATT', 'HUNDAR');
  }, /samma längd/);
});