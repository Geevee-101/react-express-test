import express from "express";
import cors from "cors";

const app = express();

const corsOptions = {
  origin: "http://localhost:5173",
};

app.use(cors(corsOptions));

app.get("/", (req, res) => {
  res.json({
    blogPost: [
      {
        title: "The Journey of a Thousand Miles",
        content:
          "An exploration of the importance of taking the first step in any journey",
      },
      {
        title: "Understanding the Universe: A Beginner's Guide",
        content:
          "A simple introduction to the vastness and wonders of the universe.",
      },
      {
        title: "The Art of Cooking: Tips and Tricks",
        content:
          "Essential tips for becoming a better cook in your own kitchen.",
      },
    ],
  });
});

app.listen(8080, () => {
  console.log("Server is running on port 8080");
});
