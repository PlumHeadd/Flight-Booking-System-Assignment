const router = require('express').Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { MailtrapClient } = require('mailtrap')
const User = require('../models/User')

const client = new MailtrapClient({ token: process.env.MAILTRAP_TOKEN })

router.post('/register', async (req, res) => {
    try {
        const {name, email, password} = req.body
        if(!name || !email || !password) return res.status(400).json({msg: 'Please enter all fields'})

        let user = await User.findOne({email})
        if(user) return res.status(400).json({msg: 'User already exists'})

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const verificationCode = Math.floor(100000 + Math.random() * 900000).toString()
        const verificationCodeExpires = Date.now() + 10 * 60 * 1000

        user = new User({
            name,
            email,
            password: hashedPassword,
            verificationCode,
            verificationCodeExpires
        })
        await user.save()

        await client.send({
            from: { email: 'hello@flightbooking.shop', name: 'Flight Booking' },
            to: [{ email }],
            subject: 'Email Verification',
            text: `Your verification code is: ${verificationCode}`,
            category: 'Verification'
        })

        res.json({msg: 'Registration successful. Check your email for verification code.'})
    } catch(err) {
        console.log(err)
        res.status(500).json({msg: 'Server error'})
    }
})

router.post('/verify', async(req, res) => {
    try{
        const {email, code} = req.body
        const user = await User.findOne({email})
        if(!user) return res.status(400).json({msg: 'User not found'})

        if(user.verificationCode !== code || user.verificationCodeExpires < Date.now()){
            return res.status(400).json({msg: 'Invalid or expired code'})
        }

        user.isVerified = true
        user.verificationCode = undefined
        user.verificationCodeExpires = undefined
        await user.save()

        res.json({msg: 'Email verified successfully'})
    }catch(err){
        console.log(err)
        res.status(500).json({msg: 'Server error'})
    }
})

router.post('/login', async (req, res) => {
    try {
        const {email, password} = req.body
        const user = await User.findOne({ email })
        if(!user) return res.status(400).json({msg: 'Invalid credentials'})

        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch) return res.status(400).json({msg: 'Invalid credentials'})

        if(!user.isVerified) return res.status(400).json({msg: 'Please verify your email first'})

        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '1d'})

        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })
    } catch(err) {
        console.log(err)
        res.status(500).json({msg: 'Server error'})
    }
})

module.exports = router
