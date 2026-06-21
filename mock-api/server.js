const express = require('express');
const app = express();

app.use(express.json());

const authRoutes = express.Router();
const userRoutes = express.Router();
const categoryRoutes = express.Router();
const brandRoutes = express.Router();
const productRoutes = express.Router();
const couponRoutes = express.Router();
const cartRoutes = express.Router();
const orderRoutes = express.Router();

authRoutes.post('/login', (req, res) => {
  res.status(201).json({ access_token: "mock_jwt_token_123" });
});

authRoutes.get('/google', (req, res) => {
  res.redirect('https://accounts.google.com/signin');
});

userRoutes.post('/', (req, res) => {
  res.status(201).json({
    _id: "65e1f7b00000000000000001",
    name: req.body.name,
    email: req.body.email
  });
});

userRoutes.get('/:id', (req, res) => {
  res.status(200).json({
    _id: req.params.id,
    name: "John Doe",
    email: "john.doe@example.com"
  });
});

userRoutes.patch('/:id', (req, res) => {
  res.status(200).json({
    _id: req.params.id,
    name: req.body.name
  });
});

userRoutes.delete('/:id', (req, res) => {
  res.status(200).json({
    _id: req.params.id,
    isDeleted: true
  });
});

categoryRoutes.post('/', (req, res) => {
  res.status(201).json({
    _id: "65e1f7b00000000000000002",
    name: req.body.name,
    description: req.body.description
  });
});

categoryRoutes.get('/', (req, res) => {
  res.status(200).json([]);
});

brandRoutes.post('/', (req, res) => {
  res.status(201).json({
    _id: "65e1f7b00000000000000003",
    name: req.body.name,
    logo: req.body.logo
  });
});

productRoutes.post('/', (req, res) => {
  res.status(201).json({
    _id: "65e1f7b00000000000000004",
    name: req.body.name,
    price: req.body.price,
    category: req.body.category,
    brand: req.body.brand
  });
});

productRoutes.get('/', (req, res) => {
  res.status(200).json([]);
});

couponRoutes.post('/', (req, res) => {
  res.status(201).json({
    _id: "65e1f7b00000000000000005",
    code: req.body.code,
    discount: req.body.discount
  });
});

cartRoutes.get('/', (req, res) => {
  res.status(200).json({ items: [], appliedCoupon: null });
});

cartRoutes.post('/', (req, res) => {
  res.status(201).json({
    items: [{ productId: req.body.productId, quantity: req.body.quantity }]
  });
});

cartRoutes.post('/apply-coupon', (req, res) => {
  res.status(201).json({
    appliedCoupon: req.body.code
  });
});

orderRoutes.post('/', (req, res) => {
  res.status(201).json({
    _id: "65e1f7b00000000000000006",
    items: req.body.items,
    totalAmount: req.body.totalAmount,
    status: "pending"
  });
});

orderRoutes.patch('/:id/status', (req, res) => {
  res.status(200).json({
    _id: req.params.id,
    status: req.body.status
  });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/brands', brandRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/coupons', couponRoutes);
app.use('/api/v1/cart', cartRoutes);
app.use('/api/v1/orders', orderRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});