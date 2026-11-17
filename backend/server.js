const http = require("http");

const recipes = [
{
id: 1,
name: "Grilled Chicken Bowl",
ingredients: ["Chicken", "Brown rice", "Broccoli"],
calories: 450
},
{
id: 2,
name: "Fresh Fruit Smoothie",
ingredients: ["Banana", "Strawberries", "Almond milk"],
calories: 220
}
];

const server = http.createServer((req, res) => {
res.setHeader("Access-Control-Allow-Origin", "*");
res.setHeader("Content-Type", "application/json");

if (req.url === "/api/recipes" && req.method === "GET") {
res.writeHead(200);
res.end(JSON.stringify(recipes));
} else {
res.writeHead(200);
res.end(JSON.stringify({
message: "Welcome to FlavorFeed API!"
}));
}
});

const PORT = 3000;

server.listen(PORT, () => {
console.log(`FlavorFeed server running at http://localhost:${PORT}`);
});