const express = require("express");
const path = require("path");
const pagesRouter = require("./backend/routes/pages");
const apiRouter = require("./backend/routes/api");
require("./backend/database/db");

const app = express();
const PORT = process.env.PORT || 8090;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "frontend", "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use("/api", apiRouter);
app.use("/", pagesRouter);

app.use((req, res) => {
  res.status(404).render("404", { title: "Không tìm thấy trang" });
});

const server = app.listen(PORT, () => {
  console.log(`A+ Study MVP đang chạy tại http://localhost:${PORT}`);
});

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    const ALT_PORT = Number(PORT) + 1;
    console.log(`Cổng ${PORT} đã bị chiếm, đang thử khởi động tại http://localhost:${ALT_PORT}...`);
    app.listen(ALT_PORT, () => {
      console.log(`A+ Study MVP đã khởi động thành công tại http://localhost:${ALT_PORT}`);
    });
  } else {
    console.error(e);
  }
});