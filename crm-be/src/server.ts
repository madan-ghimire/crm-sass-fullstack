import app from "./app.js";

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server is running at PORT: ${PORT} http://localhost:${PORT} 🚀`);
});
