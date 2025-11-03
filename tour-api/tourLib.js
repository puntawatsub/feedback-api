// {
//   "name": "Best of Paris in 7 Days Tour",
//   "info": "Paris is synonymous with the finest things that culture can offer — in art, fashion, food, literature, and ideas. On this tour, your Paris-savvy Rick Steves guide will immerse you in the very best of the City of Light: the masterpiece-packed Louvre and Orsay museums, resilient Notre-Dame Cathedral, exquisite Sainte-Chapelle, and extravagant Palace of Versailles. You'll also enjoy guided neighborhood walks through the city's historic heart as well as quieter moments to slow down and savor the city's intimate cafés, colorful markets, and joie de vivre. Join us for the Best of Paris in 7 Days!",
//   "image": "https://www.course-api.com/images/tours/tour-1.jpeg",
//   "price": "1,995"
// }

let tours = [];

let currentId = 1;

const addOne = (name, info, image, price) => {
  if (
    name === undefined ||
    info === undefined ||
    image === undefined ||
    price === undefined
  ) {
    return false;
  }
  let tour = {
    id: currentId,
    name,
    info,
    image,
    price,
  };
  tours.push(tour);
  currentId++;
  return tour;
};

const getAll = () => {
  return tours;
};

const findById = (id) => {
  const idNum = Number(id);
  const found = tours.find((tour) => tour.id === idNum);
  return found === undefined ? false : found;
};

const updateById = (id, tour) => {
  const found = findById(id);
  if (found) {
    if (tour.name !== undefined) found.name = tour.name;
    if (tour.info !== undefined) found.info = tour.info;
    if (tour.image !== undefined) found.image = tour.image;
    if (tour.price !== undefined) found.price = tour.price;
  }

  return found;
};

const deleteById = (id) => {
  const initLength = tours.length;
  tours = tours.filter((tour) => tour.id !== Number(id));
  const afterLength = tours.length;

  return afterLength < initLength;
};

if (require.main === module) {
  let result = addOne(
    "7 Days Tour",
    " Join us for the Best of Helsinki!",
    "https://www.course-api.com/images/tours/tour-x.jpeg",
    "1,495"
  );
  console.log(result);
  console.log("getAll called:", getAll());
  console.log("findById called:", findById(1));
  // rest of the tests here
  // , , , , deleteById
  console.log("findById (2) called (not found):", findById(2));
  console.log(
    'updateById(1) change name to "Hello, World"',
    updateById(1, { name: "Hello, World" })
  );
  console.log(
    "updateById(2) change name (not found)",
    updateById(2, { name: "Hello, World" })
  );

  console.log("deleteById(1) found: ", deleteById(1));
  console.log("deleteById(1) not found", deleteById(1));
}

module.exports = {
  addOne,
  getAll,
  findById,
  updateById,
  deleteById,
};
