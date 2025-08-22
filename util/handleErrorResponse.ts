const handleErrorResponse = (error: any) => {
  if (error.response) {
    console.log("Error occurred:", error.response.data.message);
  }
};

export default handleErrorResponse;
