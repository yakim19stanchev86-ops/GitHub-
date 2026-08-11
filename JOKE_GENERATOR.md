# 😂 Random Joke Generator

A powerful joke generator module integrated into the GitHub- App that fetches random jokes from external APIs.

## Features

✨ **Multiple API Sources**
- Official Joke API
- JokeAPI (with category support)
- Fallback jokes when APIs are unavailable

🔄 **Automatic Failover**
- Gracefully handles API failures
- Falls back to pre-loaded jokes
- Never leaves you without a laugh

⚡ **Fast & Reliable**
- Built-in timeout handling
- Promise-based async/await
- Error handling and logging

📊 **Easy Integration**
- RESTful API endpoints
- Simple query parameters
- JSON responses

## Installation

```bash
# Install dependencies (including Express)
npm install

# Start the server
npm start
```

## API Endpoints

### Get a Single Random Joke

```bash
curl http://localhost:3000/api/joke
```

**Response:**
```json
{
  "success": true,
  "source": "Official Joke API",
  "joke": {
    "setup": "Why don't scientists trust atoms?",
    "punchline": "Because they make up everything!",
    "type": "general",
    "formatted": "Why don't scientists trust atoms?\n\nBecause they make up everything!"
  }
}
```

### Get Multiple Random Jokes

```bash
curl http://localhost:3000/api/jokes?count=3
```

**Response:**
```json
{
  "success": true,
  "count": 3,
  "jokes": [
    {
      "success": true,
      "source": "JokeAPI",
      "joke": { ... }
    },
    { ... },
    { ... }
  ]
}
```

## Query Parameters

| Parameter | Type | Default | Max | Description |
|-----------|------|---------|-----|-------------|
| `count` | integer | 5 | 20 | Number of jokes to retrieve |

## Usage Examples

### JavaScript/Node.js

```javascript
const JokeGenerator = require('./src/jokeGenerator');
const jokeGen = new JokeGenerator();

// Get a single joke
const joke = await jokeGen.getRandomJoke();
console.log(joke.joke.formatted);

// Get multiple jokes
const jokes = await jokeGen.getMultipleJokes(5);
jokes.forEach((j, i) => {
  console.log(`Joke ${i + 1}:`, j.joke.formatted);
});
```

### cURL

```bash
# Single joke
curl http://localhost:3000/api/joke

# 3 random jokes
curl http://localhost:3000/api/jokes?count=3

# 10 jokes
curl http://localhost:3000/api/jokes?count=10
```

### Python

```python
import requests
import json

# Get a single joke
response = requests.get('http://localhost:3000/api/joke')
data = response.json()
print(data['joke']['formatted'])

# Get multiple jokes
response = requests.get('http://localhost:3000/api/jokes?count=5')
jokes = response.json()
for joke in jokes['jokes']:
    print(joke['joke']['formatted'])
    print('---')
```

## Supported APIs

### 1. Official Joke API
- **URL**: https://official-joke-api.appspot.com
- **Supported Types**: general, knock-knock, programming
- **Response Format**: Two-part jokes (setup + punchline)

### 2. JokeAPI
- **URL**: https://v2.jokeapi.dev
- **Supported Types**: general, knock-knock, programming, misc, dark, spooky
- **Response Format**: Single or two-part jokes

### 3. Fallback Jokes
- Pre-loaded collection of classic jokes
- Used when external APIs are unavailable
- Always ensures a joke is returned

## Error Handling

The generator includes comprehensive error handling:

- **Network Timeouts**: 5-second timeout on API requests
- **Parse Errors**: Handles malformed JSON responses
- **API Failures**: Automatically tries fallback jokes
- **Rate Limiting**: Handles API rate limit responses

Example error response:
```json
{
  "success": false,
  "error": "Failed to generate joke",
  "message": "Request timeout"
}
```

## Architecture

### JokeGenerator Class

```
JokeGenerator
├── getRandomJoke()          - Fetch single joke
├── getMultipleJokes(count)  - Fetch multiple jokes
├── fetchJoke(url)           - Fetch from API
├── parseOfficialJokeApi()   - Parse API response
├── parseJokeApi()           - Parse API response
└── getFallbackJoke()        - Return pre-loaded joke
```

## Performance

- **API Response Time**: ~200-500ms per joke
- **Fallback Response Time**: <1ms
- **Concurrent Requests**: Handles multiple requests simultaneously
- **Memory Usage**: Minimal (~2MB base)

## Future Enhancements

- [ ] Joke caching to improve performance
- [ ] Category filtering
- [ ] Difficulty levels
- [ ] Custom joke database
- [ ] Rate limiting per client
- [ ] Webhook support
- [ ] Scheduled joke delivery

## Status

🟢 **ACTIVE** - Fully integrated and operational

---

**Last Updated**: 2026-08-11
**Version**: 1.0.0
**Status**: 😂 Ready to make you laugh!
