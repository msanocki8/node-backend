import { Router } from "express";
const router = Router();

router.get("/api/test", (req, res) => {
  res.json({ message: "hello, from our API" });
});

router.get("/api/test/:id", (req, res) => {
  const id = req.params.id;
  console.log(req.query);
  res.json({ message: "hello, from our API", userId: id });
});

router.post("api/test"),
  (req, res) => {
    const user = req.body;
    const result = { message: "user created" };
    res.status(201).json({ ...user, ...result });
  };

  export default router;