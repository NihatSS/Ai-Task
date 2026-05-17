export const validateAnalyzeRequest = (req, res, next) => {
  const { text } = req.body;

  if (typeof text !== "string") {
    return res.status(400).json({ message: "Text is required." });
  }

  const trimmed = text.trim();

  if (trimmed.length < 10) {
    return res.status(400).json({
      message: "Please enter at least 10 characters before analyzing."
    });
  }

  if (trimmed.length > 12000) {
    return res.status(400).json({
      message: "Text is too long. Please keep submissions under 12,000 characters."
    });
  }

  req.body.text = trimmed;
  next();
};
