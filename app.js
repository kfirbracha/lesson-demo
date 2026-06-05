const express = require("express");
const app = express();

app.use(express.json());

// middleware
app.use((req, res, next) => {
	console.log("Request:", req.method, req.url);
	next();
});

// basic route
app.get("/hello", (req, res) => {
	res.json({ message: "Hello World" });
});

// auth demo
app.get("/secure", (req, res) => {
	const token = req.headers.authorization;

	if (!token) {
		return res.status(401).send("Unauthorized");
	}

	res.send("Welcome!");
});

// slow route
app.get("/slow", async (req, res) => {
	await new Promise((r) => setTimeout(r, 2000));
	res.json({ message: "Slow response" });
});

// error route
app.get("/error", (req, res) => {
	throw new Error("Boom");
});

app.listen(3000, () => {
	console.log("Server running on port 3000");
});
