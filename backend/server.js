import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// ==========================
// DUMMY DATABASE (IN MEMORY)
// ==========================
const users = [
  {
    id: 1,
    name: "Ayup",
    email: "ayup@mail.com",
    password: "123456",
    role: "pasien",
  },
];

// TEST ROUTE
app.get("/", (req, res) => {
  res.json({ message: "Backend jalan 🚀" });
});

// ==========================
// REGISTER
// ==========================
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Semua field wajib diisi",
    });
  }

  const existingUser = users.find((u) => u.email === email);
  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: "Email sudah terdaftar",
    });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email,
    password,
    role: "pasien",
  };

  users.push(newUser);

  res.json({
    success: true,
    user: {
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    },
  });
});

// ==========================
// LOGIN
// ==========================
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Email atau password salah",
    });
  }

  res.json({
    success: true,
    user: {
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
