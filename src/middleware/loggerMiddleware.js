const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Redux Action:", action.type);

  const result = next(action);

  console.log("Updated State:", store.getState());

  return result;
};

export default loggerMiddleware;