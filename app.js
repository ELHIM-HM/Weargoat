require("express-async-errors"); // for handling async errors automaticaly without try-catch
const express = require("express");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");

const app = express();

// import middlwares

const corsMidd = require("./middlewares/corsMidd.js");
// const visitorMidd = require("./middlewares/visitorMidd.js");

// import routers
const productRouter = require("./routes/productRouter.js");
const cartRouter = require("./routes/cartRouter.js");
const wishsRouter = require("./routes/wishsRouter.js");
const ordersRouter = require("./routes/ordersRouter.js");
const colCatRouter = require("./routes/colCatRouter.js");
const adminRouter = require("./routes/admin/adminRouter.js");
const userRouter = require('./routes/userRouter.js')
const compression = require("compression")


// development middlewares
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.use(compression({
  level : 6,
  
}))

app.use((req,res,next)=>{
  const contentType = req.headers['content-type'];
  if(contentType){
    console.log('content type : ',contentType)
  }else {
    console.log( 'uknow content')
  }

  next()
})

// session middleware
app.use(corsMidd);
app.use(cookieParser());
// app.use(visitorMidd)

// middlewares
app.use(express.json({limit : '50mb'}));
app.use(express.urlencoded({limit : '50mb', extended: true  }));

// ROUTES
app.use("/api/v1/products", productRouter);
app.use("/api/v1/carts", cartRouter);
app.use("/api/v1/wishs", wishsRouter);
app.use("/api/v1/orders", ordersRouter);
app.use("/api/v1/", colCatRouter);
app.use('/api/v1/users',userRouter)

// admin routes


app.use("/api/v1/admin", adminRouter);

app.use((err, req, res, next) => {
  console.error(err.stack); // log detailed error

  if (process.env.NODE_ENV === "development") {
    res.status(500).send({ message: err.message, stack: err.stack });
  } else {
    res.status(500).send({
      message: "An unexpected error occurred. Please try again later.",
    });
  }
});

module.exports = app;
