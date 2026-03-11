const router = require('express').Router()
const Flight = require('../models/Flight')

router.post('/', async(req,res) => {
    try{
        const flight = new Flight(req.body)
        await flight.save()
        res.status(201).json(flight)
    }catch(err){
        res.status(500).json({msg: 'Server error'})
    }
})

router.get('/', async(req,res) => {
    try{
        const flights = await Flight.find()
        res.json(flights)
    }catch(err){
        res.status(500).json({msg: 'Server error'})
    }
})

router.get('/search', async(req, res) => {
    try {
        const {from, to, date} = req.query
        let filter = {}
        if(from) filter.from = from
        if(to) filter.to = to
        if(date){
            const start = new Date(date)
            start.setHours(0,0,0,0)
            const end = new Date(date)
            end.setHours(23,59,59,999)
            filter.date = {$gte: start, $lte: end}
        }
        const flights = await Flight.find(filter)
        res.json(flights)
    } catch(err) {
        res.status(500).json({msg: 'Server error'})
    }
})

router.get('/:id', async(req,res) => {
    try{
        const flight = await Flight.findById(req.params.id)
        if(!flight) return res.status(404).json({msg: 'Flight not found'})
        res.json(flight)
    }catch(err){
        res.status(500).json({msg: 'Server error'})
    }
})

router.put('/:id', async(req,res) => {
    try{
        const flight = await Flight.findByIdAndUpdate(req.params.id, req.body, {new: true})
        if(!flight) return res.status(404).json({msg: 'Flight not found'})
        res.json(flight)
    }catch(err){
        res.status(500).json({msg: 'Server error'})
    }
})

router.delete('/:id', async(req,res) => {
    try{
        const flight = await Flight.findByIdAndDelete(req.params.id)
        if(!flight) return res.status(404).json({msg: 'Flight not found'})
        res.json({msg: 'Flight deleted'})
    }catch(err){
        res.status(500).json({msg: 'Server error'})
    }
})

module.exports = router
