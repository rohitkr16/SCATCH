# SCATCH — E-Commerce Web Application

SCATCH is a full-stack e-commerce web application built to provide a simple and user-friendly online shopping experience. Users can browse products, explore discounted items, and manage their shopping experience through a web interface. The application includes product management functionality for administrators.

## 🚀 Features

- **Product Listing:** Display products with images, prices, and discounts.
- **Product Filtering:** Browse all products or view discounted products.
- **Product Sorting:** Sort products using the available sorting options.
- **Product Management:** Create products with images, prices, discounts, and custom colors.
- **Image Uploads:** Upload and store product images using Multer and MongoDB.
- **User Authentication:** User-related routes and authentication functionality.
- **Session Management:** Maintain session-based information.
- **Flash Messages:** Display success and error notifications.
- **Dynamic UI:** Render product information dynamically using EJS templates.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework and routing |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| EJS | Dynamic server-side rendering |
| Tailwind CSS | Styling and responsive UI |
| Multer | Product image uploads |
| express-session | Session management |
| connect-flash | Flash notifications |
| dotenv | Environment variable configuration |

## 📂 Project Structure

```text
SCATCH/
├── config/
│   ├── mongoose-connection.js
│   └── multer.js
├── middleware/
├── models/
│   ├── product-model.js
│   └── userModel.js
├── routes/
│   ├── index.js
│   ├── productRouter.js
│   ├── usersRouter.js
│   └── ownersRouter.js
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   └── shop.ejs
├── public/
├── .env
├── .gitignore
├── app.js
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd SCATCH
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your actual GitHub repository URL.

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root and add the environment variables required by your application.

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/scatch
EXPRESS_SESSION_SECRET=your_secret_key
```

Make sure your MongoDB server is running. If your project uses different environment variable names, keep the names consistent with your code.

### 4. Start the application

```bash
npx nodemon app.js
```

Alternatively, if your `package.json` contains a suitable start script:

```bash
npm start
```

### 5. Open in your browser

```text
http://localhost:3000
```

## 🛍️ Product Management

Administrators can create products by providing details such as:

- Product name
- Price
- Discount
- Product image
- Background color
- Product panel color
- Text color

Product data is managed through MongoDB, while uploaded image data is stored in the database.

## 🔐 Security Notes

- Store credentials and secrets in environment variables.
- Never commit your `.env` file to GitHub.
- Validate user input on the server.
- Configure secure session cookies before deploying to production.
- Add appropriate authentication and authorization checks to protected routes.

## 🎯 Project Objective

The objective of SCATCH is to demonstrate full-stack web development concepts, including RESTful routing, database integration, dynamic template rendering, file uploads, session management, and CRUD operations.

## 🔮 Future Improvements

- Shopping cart and checkout functionality
- Product search and advanced filtering
- Online payment gateway integration
- Order tracking and order history
- Product reviews and ratings
- Responsive design improvements
- Deployment to a cloud hosting platform

## 👨‍💻 Author

**Rohit Kumar**

B.Tech Computer Science Engineering Student

Vivekananda Global University, Jaipur, Rajasthan

GitHub: [Your GitHub Profile](https://github.com/)

LinkedIn: [Your LinkedIn Profile](https://www.linkedin.com/)

---

⭐ If you find this project useful, consider giving the repository a star.

**Built with Node.js, Express.js, MongoDB, and EJS.**