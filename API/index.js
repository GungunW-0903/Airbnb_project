require('dotenv').config();
const express = require("express");
const cors = require('cors');
const app = express();
const User = require('./models/User.js')
const mongoose = require("mongoose");
const imageDownloader = require('image-downloader');
const bcrypt = require('bcryptjs');
const PlaceModel = require("./models/Place.js");
const Booking = require("./models/Booking.js")
// const jwt=require('jsonwebtoken');
// const cookieParser=require('cookie-parser');
const bcryptSalt = bcrypt.genSaltSync(10);
app.use(express.json());
// app.use(cookieParser());
app.use('/uploads', express.static(__dirname + '/uploads'));

app.use(express.urlencoded({ extended: true }));
// const jwtSecret='A947921804820RTY';


const MONGO_URL = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/airbnb';

// Cache the connection promise so we only connect once per serverless instance
let connPromise = null;
function connectDB() {
    if (!connPromise) {
        connPromise = mongoose.connect(MONGO_URL).then(() => {
            console.log("connection successfull");
        }).catch((err) => {
            connPromise = null; // reset so next request retries
            console.log("DB connection error:", err);
            throw err;
        });
    }
    return connPromise;
}

// Start connecting immediately (helps in non-serverless environments)
connectDB();

app.use(cors());

// Middleware: ensure DB is connected before handling any request
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (err) {
        res.status(500).json({ error: 'Database connection failed' });
    }
});

// app.options('*',cors(corsOptions));




// A08nycUPtmsx5DX5


app.get('/', (req, res) => {
    res.send("test ok");
})

app.get('/debug-db', (req, res) => {
    res.json({
        mongoState: mongoose.connection.readyState,
        // 0=disconnected, 1=connected, 2=connecting, 3=disconnecting
        mongoURL_set: !!process.env.MONGO_URL,
    });
})
app.post("/api/register", async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const userDoc = await User.create({
            name,
            email,

            password: bcrypt.hashSync(password, bcryptSalt)
        });
        res.status(201).json(userDoc);
    } catch (e) {
        res.status(422).json({ error: e.message })
    }

    //   app.post("/login",async(req,res)=>{
    //     const {email,password}=req.body;
    //     const userDoc= await User.findOne({email});
    //     if(userDoc){

    //         const passOk = bcrypt.compareSync(password, userDoc.password);
    //         if(passOk){
    //             jwt.sign({
    //                 email:userDoc.email,
    //                 id:userDoc._id,
    //                 name:userDoc.name
    //             }.jwtSecret, {},(err,token)=>{
    //                 if(err) throw err;
    //                 res.cookie('token',token).json('pass ok');
    //              });
    //             res.cookie('token','').json(data);
    //     } else{
    //         res.status(422).json('pass not ok');
    //     }
    // } else{
    //     res.json('not found');
    // }
    //   })







    // try{
    //  const userDoc= new User({
    //     name,
    //     email,
    //     password,
    //  })
    //  await User.insertMany([userDoc])
    //  userDoc.save()
    //  .then((res)=>{
    //     console.log("Your userDoc is created");
    //   res.json(userDoc);
    //  })
    //  .catch((err)=>{
    //     console.log(err);
    //  })
    // }
    //     catch(e){
    //         res.status(422).json(e);
    // res.json({userDoc});
    // UserModel.create(req.body)
    // .then(employees=> res.json(employees))
    // .catch(err=>res.json(err))
    // }
})

app.post("/login", async (req, res) => {
    const { email, password } = req.body;
    const userDoc = await User.findOne({ email });
    if (userDoc) {
        const passOk = bcrypt.compareSync(password, userDoc.password);
        if (passOk) {
            res.json(userDoc);
        } else {
            res.status(422).json({ error: 'pass not ok' });
        }
    } else {
        res.status(404).json({ error: 'not found' });
    }
})

// app.post("/upload-by-link",async (req,res)=>{
//     const {link}=req.body;
//     const newName='photo'+Date.now() + '.jpg';
//     await imageDownloader.image({
//         url:link,
//         dest:__dirname + '/uploads'+ newName,
//     })
//     res.json(newName);
// })

// app.post('/logout/:id',async(req,res)=>{
//     let {id}=req.params;
//     let deletedUser= await useSyncExternalStore.findByIdAndDelete(id);
//     res.redirect("/login");

// 

// /bookings/:id wala end point khan h?? phele to  haan vo booking page m h single booking wala page khul rha tha... han han usme content change kiya tha single booking nhi aana tha particular page ko open karke us place ka content pura aana chahiye jaise title address photos.. 
// are but jse hi vo form fill krke single booking wala page aarha tha to use htaaya h ky? han vo booking page m h content comment out h uska.. vo work kar raha h
//ok to ab aap chahti h ki..my booking wale page m kisi bhi booking ko click krne pr...uska content aaye? haan haan


app.post("/places", async (req, res) => {
    try {
        const PlaceDoc = await PlaceModel.create({
            owner: req.body.owner,
            title: req.body.title,
            address: req.body.address,
            photos: req.body.addedPhotos,
            description: req.body.description,
            perks: req.body.perks,
            extraInfo: req.body.extraInfo,
            checkIn: req.body.checkIn,
            checkOut: req.body.checkOut,
            maxGuests: req.body.maxGuests,
            price: req.body.price,


        });
        res.status(201).json(PlaceDoc);
    } catch (e) {
        res.status(422).json({ error: e.message })
    }



})
app.get("/places", async (req, res) => {
    try {
        const places = await PlaceModel.find();
        res.json(places);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.get('/places/:id', async (req, res) => {
    const { id } = req.params;
    res.json(await PlaceModel.findById(id));
});
app.post("/bookings", (req, res) => {

    const { place, photos, checkIn, checkOut, numberOfGuests, name, phone, price, title, address } = req.body;
    Booking.create({
        place, photos, checkIn, checkOut, numberOfGuests, name, phone, price, title, address


    }).then((doc) => {

        res.json(doc);
    }).catch((err) => {
        throw err;
    })
})

// app.get("/bookings",async (req,res)=>{
//      const{id}=req.params;
//      try {
//         const bookings = await Booking.find(id);
//         res.json(bookings);
//     } catch (e) {

//         res.status(500).json({ error: e.message });
//     }



app.get("/showbookings/:name", async (req, res) => {

    const { name } = req.params;

    try {

        const bookings = await Booking.find({ name });

        res.json(bookings);


    } catch (e) {

        res.status(500).json({ message: "Error fetching bookings", error: e.message });

    }

});

app.get("/bookings/:id", async (req, res) => {
    const { id } = req.params;

    try {

        const bookings = await Booking.findById(id);

        // }

        res.json(bookings);


    } catch (e) {

        res.status(500).json({ message: "Error fetching bookings", error: e.message });

    }

});

app.delete("/bookings/:id", async (req, res) => {
    const { id } = req.params;
    try {
        await Booking.findByIdAndDelete(id);
        res.json({ message: "Booking cancelled successfully" });
    } catch (e) {
        res.status(500).json({ message: "Error cancelling booking", error: e.message });
    }
});

// app.get("/showbookings/:id", async (req, res) => {

//     const { id } = req.params;

//     try {

//         const bookings = await Booking.findById(id); 

//         res.json(bookings);


//     } catch (e) {

//         res.status(500).json({ message: "Error fetching bookings", error: e.message });

//     }

// });







// Only listen when running locally (not on Vercel)
if (process.env.VERCEL !== '1') {
    app.listen(process.env.PORT || 8080, () => {
        console.log("app is listening on port 8080");
    });
}

// Export for Vercel serverless
module.exports = app;