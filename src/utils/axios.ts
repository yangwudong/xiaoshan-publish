export const logError = (error:any) => {
  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    console.error('Error Response Data:', error.response.data);
    console.error('Error Status Code:', error.response.status);
    console.error('Error Headers:', error.response.headers);
  } else if (error.request) {
    // The request was made but no response was received
    // `error.request` is an instance of XMLHttpRequest in the browser and an instance of
    // http.ClientRequest in node.js
    console.error('No response received:', error.request);
  } else {
    // Something happened in setting up the request that triggered an Error
    console.error('Error Message:', error.message);
  }
  console.error('Error Config:', error.config); // The config that was used to make the request
}
