const router = require('express').Router()
const auth = require('../middleware/auth')
const Booking = require('../models/Booking')
const Flight = require('../models/Flight')

router.use(auth)

router.post('/', async(req,res) => {
    try{
        const {flightId, numberOfSeats = 1} = req.body
        const flight = await Flight.findById(flightId)
        if(!flight) return res.status(404).json({msg: 'Flight not found'})

        if(flight.availableSeats < numberOfSeats){
            return res.status(400).json({msg: 'Not enough seats available'})
        }

        flight.availableSeats -= numberOfSeats
        await flight.save()

        const booking = new Booking({
            user: req.user.id,
            flight: flightId,
            numberOfSeats,
            totalPrice: flight.price * numberOfSeats
        })
        await booking.save()

        res.status(201).json(booking)
    }catch(err){
        console.log(err)
        res.status(500).json({msg: 'Server error'})
    }
})

router.get('/', async(req,res) => {
    try{
        const bookings = await Booking.find({user: req.user.id}).populate('flight')
        res.json(bookings)
    }catch(err){
        res.status(500).json({msg: 'Server error'})
    }
})

router.put('/:id/cancel', async(req,res) => {
    try{
        const booking = await Booking.findById(req.params.id)
        if(!booking) return res.status(404).json({msg: 'Booking not found'})

        if(booking.user.toString() !== req.user.id){
            return res.status(401).json({msg: 'Not authorized'})
        }

        booking.status = 'canceled'
        await booking.save()

        const flight = await Flight.findById(booking.flight)
        flight.availableSeats += booking.numberOfSeats
        await flight.save()

        res.json(booking)
    }catch(err){
        console.log(err)
        res.status(500).json({msg: 'Server error'})
    }
})

module.exports = router
