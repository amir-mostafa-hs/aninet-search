import express from "express";
import axios from "axios";
import cors from "cors";
import * as cheerio from "cheerio";
import decodeLink from "./utils/decodeLink.js";

const app = express();
app.use(cors());

app.get("/search", async (req, res) => {
  const q = req.query.q;
  const page = req.query.page || 1;

  if (!q) {
    return res.status(400).json({ error: "Query is required" });
  }

  try {
    const url = `https://search.bertina.ir/search?q=${q}&page=${page}`;

    const response = await axios.get(url);
    const html = response.data;

    const $ = cheerio.load(html);

    // extract search result
    const results = [];

    $("article").each((i, el) => {
      const title = $(el).find("h3 a").text().trim();
      const rawLink = $(el).find("h3 a").attr("href");
      const description = $(el).find("p").text().trim();
      const site = $(el).find("cite").text().trim();

      const link = decodeLink(rawLink);

      results.push({
        title,
        link,
        description,
        site,
      });
    });

    // extract pagination
    const pages = [];

    $("nav a").each((i, el) => {
      const href = $(el).attr("href");
      const text = $(el).text().trim();

      if (href && text) {
        const pageMatch = href.match(/page=(\d+)/);
        const pageNumber = pageMatch ? parseInt(pageMatch[1]) : 1;

        pages.push(pageNumber);
      }
    });

    const totalPages = Math.max(...pages, 1);
    const currentPage = parseInt(page);

    res.json({
      results,
      pagination: {
        currentPage,
        totalPages,
        hasNext: currentPage < totalPages,
        hasPrev: currentPage > 1,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch search results" });
  }
});

app.listen(3001, () => {
  console.log("Server running on port 3001");
});
