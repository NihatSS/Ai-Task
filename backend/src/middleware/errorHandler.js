export const errorHandler = (error, _req, res, _next) => {
  console.error(error);

  if (error.name === "CastError") {
    return res.status(400).json({ message: "Invalid id format." });
  }

  res.status(error.status || 500).json({
    message: error.message || "Something went wrong."
  });
};
