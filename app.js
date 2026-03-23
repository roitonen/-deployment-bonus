import express from 'express';
import capitalize from './src/capitalize.js';
import words from './src/words.js';
import slice from './src/slice.js';
import toNumber from './src/toNumber.js';
import endsWith from './src/endsWith.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

/**
 * @route GET /capitalize
 * @description Capitalizes the first letter of a word
 * @param {string} req.query.word - The word to capitalize
 * @returns {{ result: string }} Capitalized word
 * @example GET /capitalize?word=hello → { "result": "Hello" }
 */
app.get('/capitalize', (req, res) => {
  const {word} = req.query;
  if (word === undefined) {
    return res.status(400).json({error: 'Missing query parameter: word'});
  }
  res.json({result: capitalize(word)});
});

/**
 * @route GET /words
 * @description Splits a string into an array of words
 * @param {string} req.query.str - The string to split
 * @returns {{ result: string[] }} Array of words
 * @example GET /words?str=hello+world → { "result": ["hello", "world"] }
 */
app.get('/words', (req, res) => {
  const {str} = req.query;
  if (str === undefined) {
    return res.status(400).json({error: 'Missing query parameter: str'});
  }
  res.json({result: words(str)});
});

/**
 * @route POST /slice
 * @description Returns a slice of an array
 * @param {Object} req.body
 * @param {Array}  req.body.array - The array to slice
 * @param {number} [req.body.start] - Start index (inclusive)
 * @param {number} [req.body.end]   - End index (exclusive)
 * @returns {{ result: Array }} Sliced array
 * @example POST /slice  { "array": [1,2,3,4], "start": 1, "end": 3 } → { "result": [2, 3] }
 */
app.post('/slice', (req, res) => {
  const {array, start, end} = req.body;
  if (!Array.isArray(array)) {
    return res.status(400).json({error: 'Body must contain an array field'});
  }
  res.json({result: slice(array, start, end)});
});

/**
 * @route GET /toNumber
 * @description Converts a value to a number
 * @param {string} req.query.value - The value to convert
 * @returns {{ result: number }} Converted number
 * @example GET /toNumber?value=3.2 → { "result": 3.2 }
 */
app.get('/toNumber', (req, res) => {
  const {value} = req.query;
  if (value === undefined) {
    return res.status(400).json({error: 'Missing query parameter: value'});
  }
  res.json({result: toNumber(value)});
});

/**
 * @route GET /endsWith
 * @description Checks if a string ends with a given target string
 * @param {string} req.query.str    - The string to inspect
 * @param {string} req.query.target - The string to search for
 * @returns {{ result: boolean }} True if str ends with target
 * @example GET /endsWith?str=hello&target=lo → { "result": true }
 */
app.get('/endsWith', (req, res) => {
  const {str, target} = req.query;
  if (str === undefined || target === undefined) {
    return res.status(400).json({error: 'Missing query parameters: str, target'});
  }
  res.json({result: endsWith(str, target)});
});

/**
 * @route GET /health
 * @description Health check endpoint used by Azure and AWS to verify the app is running
 * @returns {{ status: string }} Always returns { "status": "ok" }
 */
app.get('/health', (req, res) => {
  res.json({status: 'ok'});
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;