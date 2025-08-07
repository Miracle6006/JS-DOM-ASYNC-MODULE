function fetchDataWithCallback(callback) {
  setTimeout(function () {
    let error = true

    try {
      if (error) {
        throw new Error("Fetch failed");
      }
      // Success case
      callback("Data fetched");
    } catch (err) {
      console.error("Error:", err.message);
    }
  }, 2000);
}

// Call the function and provide a callback
fetchDataWithCallback(function (result) {
  console.log(result);
});
