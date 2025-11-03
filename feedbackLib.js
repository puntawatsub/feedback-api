// feedbackLib.js
// Simple in-memory store. In a real app you'd use a DB.
let _idCounter = 1;
const _store = [];

/**
 * Create one feedback
 * @param {string} sender
 * @param {string} message
 * @param {number} rating (1–5)
 */
function addOne(sender, message, rating) {
  if (!sender || !message || typeof rating !== "number") {
    return { error: "sender, message, and numeric rating are required" };
  }
  const newItem = {
    id: _idCounter++,
    sender,
    message,
    rating
  };
  _store.push(newItem);
  return newItem;
}

function getAll() {
  return [..._store];
}

function findById(id) {
  id = Number(id);
  return _store.find(f => f.id === id) || null;
}

function updateById(id, updates) {
  id = Number(id);
  const idx = _store.findIndex(f => f.id === id);
  if (idx === -1) return null;

  const current = _store[idx];
  const next = {
    ...current,
    ...(updates.sender !== undefined ? { sender: updates.sender } : {}),
    ...(updates.message !== undefined ? { message: updates.message } : {}),
    ...(updates.rating !== undefined ? { rating: updates.rating } : {})
  };
  _store[idx] = next;
  return next;
}

function deleteById(id) {
  id = Number(id);
  const idx = _store.findIndex(f => f.id === id);
  if (idx === -1) return false;
  _store.splice(idx, 1);
  return true;
}

module.exports = {
  addOne,
  getAll,
  findById,
  updateById,
  deleteById
};

// Quick manual tests if run directly: `node feedbackLib.js`
if (require.main === module) {
  let result = addOne(
    "John Smith",
    "Great session on React components! I found the examples very helpful.",
    4
  );
  console.log("addOne:", result);
  console.log("getAll:", getAll());
  console.log("findById(1):", findById(1));
  console.log("updateById(1):", updateById(1, { rating: 5 }));
  console.log("deleteById(1):", deleteById(1));
  console.log("getAll after delete:", getAll());
}
