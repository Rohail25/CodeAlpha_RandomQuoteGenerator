export function getRandomQuote(quotes, currentId = null) {
  if (!Array.isArray(quotes) || quotes.length === 0) {
    return null;
  }

  if (quotes.length === 1) {
    return quotes[0];
  }

  const availableQuotes = currentId
    ? quotes.filter((quote) => quote.id !== currentId)
    : quotes;

  const randomIndex = Math.floor(Math.random() * availableQuotes.length);
  return availableQuotes[randomIndex];
}
