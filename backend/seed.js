const mongoose = require('mongoose')
require('dotenv').config()
const Flight = require('./models/Flight')

const flights = [
    {
        flightNumber: 'MS-401',
        from: 'Cairo',
        to: 'Dubai',
        date: new Date('2026-04-15'),
        totalSeats: 180,
        availableSeats: 180,
        price: 250
    },
    {
        flightNumber: 'MS-502',
        from: 'Cairo',
        to: 'London',
        date: new Date('2026-04-16'),
        totalSeats: 200,
        availableSeats: 200,
        price: 450
    },
    {
        flightNumber: 'EK-201',
        from: 'Dubai',
        to: 'Cairo',
        date: new Date('2026-04-17'),
        totalSeats: 150,
        availableSeats: 150,
        price: 280
    },
    {
        flightNumber: 'BA-303',
        from: 'London',
        to: 'Cairo',
        date: new Date('2026-04-18'),
        totalSeats: 220,
        availableSeats: 220,
        price: 500
    },
    {
        flightNumber: 'MS-610',
        from: 'Cairo',
        to: 'Istanbul',
        date: new Date('2026-04-15'),
        totalSeats: 160,
        availableSeats: 160,
        price: 200
    }
]

mongoose.connect(process.env.MONGO_URI)
.then(async () => {
    await Flight.deleteMany({})
    await Flight.insertMany(flights)
    console.log('Seeded 5 flights successfully')
    process.exit(0)
})
.catch(err => {
    console.log(err)
    process.exit(1)
})
