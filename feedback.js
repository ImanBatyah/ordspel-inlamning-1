function getFeedback(guess, secret) {
  if (typeof guess !== 'string' || typeof secret !== 'string') {
    throw new TypeError('Båda argumenten måste vara strängar.');
  }

  if (guess.length !== secret.length) {
    throw new Error('Orden måste ha samma längd.');
  }

  const result = new Array(guess.length);
  const secretLetters = secret.split('');

  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === secret[i]) {
      result[i] = {
        letter: guess[i],
        result: 'correct'
      };
      secretLetters[i] = null;
    }
  }

  for (let i = 0; i < guess.length; i++) {
    if (result[i]) {
      continue;
    }

    const misplacedIndex = secretLetters.indexOf(guess[i]);

    if (misplacedIndex !== -1) {
      result[i] = {
        letter: guess[i],
        result: 'misplaced'
      };
      secretLetters[misplacedIndex] = null;
    } else {
      result[i] = {
        letter: guess[i],
        result: 'incorrect'
      };
    }
  }

  return result;
}

module.exports = { getFeedback };