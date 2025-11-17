// index.js
const express = require('express');

const app = express();
app.use(express.json()); // parse JSON bodies

// reverseArray utility (two-pointer, in-place on a copy)
function reverseArray(arr) {
  // defensive copy so we don't mutate caller data
  const a = arr.slice();
  let left = 0;
  let right = a.length - 1;
  while (left < right) {
    const tmp = a[left];
    a[left] = a[right];
    a[right] = tmp;
    left += 1;
    right -= 1;
  }
  return a;
}

// POST /reverse
// expects JSON body: { "array": [1,2,3] }
app.post('/reverse', (req, res) => {
  const { array } = req.body;

  // basic validation
  if (!Array.isArray(array)) {
    return res.status(400).json({ error: "Request body must contain 'array' (an array)." });
  }

  const reversed = reverseArray(array);
  return res.json({ reversed });
});

// health check
app.get('/', (req, res) => res.send('Array Awakening API alive'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
