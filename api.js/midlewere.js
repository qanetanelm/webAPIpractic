console.log("Hello World");
export default function midlewere(req, res, next) {
  console.log("Hello World");
  next();
}