// 1. Callbacks (traditional)
function fetchData(callback) {
  setTimeout(() => {
    callback('Data received!');
  }, 1000);
}

// 2. Promises (ES6+)
const fetchDataPromise = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`Promise resolved! for ${id}`), 1000);
  });
};

// 3. Async/Await (ES8+)
async function getData(id) {
  const result = await fetchDataPromise(id);
  console.log(result);
}


getData("Siva"); // Call the async function
console.log("do other while getting data")