const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    place: { type: mongoose.Schema.Types.ObjectId, required: true },
    photos:[String],
    // user:{type:mongoose.Schema.Types.ObjectId,required:true},
    checkIn: { type: Date, required: true },
    checkOut: { type: Date, required: true },
    numberOfGuests: {type: Number},
    name: { type: String, required: true },
    phone: { type: String, required: true },
    price: Number,
    title:{type:String,required:true},
    address:{type:String,required:true},
    
});

const BookingModel = mongoose.model("Booking", bookingSchema);
module.exports = BookingModel;