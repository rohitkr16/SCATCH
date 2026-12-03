
const express = require("express");
const router = express.Router();
const productModel = require("../models/product-model");
const isLoggedIn = require("../middleware/isLoggedIn");
const userModel = require("../models/user-model");

// Home page
router.get("/", (req, res) => {
    if (req.cookies && req.cookies.token) {
        return res.redirect("/shop");
    }

    res.render("index", {
        error: req.flash("error"),
        loggedIn: false
    });
});

// Shop page
router.get("/shop", isLoggedIn, async (req, res) => {
    try {
        const sortby = req.query.sortby || "newest";
        const discounted = req.query.discounted === "true";

        const query = {};

        if (discounted) {
            query.discount = { $gt: 0 };
        }

        const sortOptions = sortby === "popular"
            ? { discount: -1, _id: -1 }
            : { _id: -1 };
        const products = await productModel.find(query).sort(sortOptions);

        const success = req.flash("success");
        const error = req.flash("error");

        res.render("shop", {
            products,
            success,
            error,
            sortby,
            discounted,
            loggedIn: true
        });
    } catch (error) {
        console.error("Shop route error:", error);
        res.status(500).send("Unable to load shop page");
    }
});

router.get("/addtocart/:id", isLoggedIn, async (req, res) => {
    try {
        const product = await productModel.findById(req.params.id);
        if (!product) {
            req.flash("error", "Product not found");
            return res.redirect("/shop");
        }

        await userModel.findByIdAndUpdate(req.user._id, {
            $push: { cart: product._id }
        });

        req.flash("success", `${product.name} added to cart`);
        res.redirect("/shop");
    } catch (error) {
        console.error("Add to cart error:", error);
        req.flash("error", "Unable to add product to cart");
        res.redirect("/shop");
    }
});

router.get("/cart", isLoggedIn, async (req, res) => {
    try {
        const user = await userModel
            .findById(req.user._id)
            .populate("cart");

        const productCounts = new Map();
        for (const product of user.cart) {
            if (!product) continue;
            const id = product._id.toString();
            productCounts.set(id, (productCounts.get(id) || 0) + 1);
        }

        const products = [];
        const bill = [];
        for (const [id, quantity] of productCounts) {
            const product = user.cart.find((item) => item && item._id.toString() === id);
            products.push({ product, quantity });
            const itemTotal = Math.max(0, Number(product.price) - Number(product.discount || 0));
            bill.push((itemTotal + 20) * quantity);
        }

        res.render("cart", {
            user: { cart: products.map((item) => item.product) },
            quantities: products.map((item) => item.quantity),
            bill,
            success: req.flash("success"),
            error: req.flash("error"),
            loggedIn: true
        });
    } catch (error) {
        console.error("Cart route error:", error);
        req.flash("error", "Unable to load your cart");
        res.redirect("/shop");
    }
});

router.get("/cart/increase/:id", isLoggedIn, async (req, res) => {
    try {
        await userModel.findByIdAndUpdate(req.user._id, {
            $push: { cart: req.params.id }
        });
        res.redirect("/cart");
    } catch (error) {
        req.flash("error", "Unable to update cart");
        res.redirect("/cart");
    }
});

router.get("/cart/decrease/:id", isLoggedIn, async (req, res) => {
    try {
        const user = await userModel.findById(req.user._id);
        const index = user.cart.findIndex(
            (productId) => productId.toString() === req.params.id
        );
        if (index >= 0) {
            user.cart.splice(index, 1);
            await user.save();
        }
        res.redirect("/cart");
    } catch (error) {
        req.flash("error", "Unable to update cart");
        res.redirect("/cart");
    }
});

router.post("/cart/remove/:id", isLoggedIn, async (req, res) => {
    try {
        await userModel.findByIdAndUpdate(req.user._id, {
            $pull: { cart: req.params.id }
        });
        req.flash("success", "Product removed from cart");
        res.redirect("/cart");
    } catch (error) {
        req.flash("error", "Unable to remove product");
        res.redirect("/cart");
    }
});

router.post("/checkout", isLoggedIn, async (req, res) => {
    try {
        const user = await userModel.findById(req.user._id).populate("cart");
        if (!user.cart.length) {
            req.flash("error", "Your cart is empty");
            return res.redirect("/cart");
        }

        let amount = 0;
        for (const product of user.cart) {
            amount += Math.max(0, Number(product.price) - Number(product.discount || 0)) + 20;
        }

        user.orders.push({
            items: user.cart.map((product) => product._id),
            amount,
            status: "Placed",
            createdAt: new Date()
        });
        user.cart = [];
        await user.save();

        req.flash("success", "Order placed successfully");
        res.redirect("/shop");
    } catch (error) {
        console.error("Checkout error:", error);
        req.flash("error", "Unable to place order");
        res.redirect("/cart");
    }
});

module.exports = router;