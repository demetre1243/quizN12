const express = require('express');
const app = express();
const port = 5000;

app.use(express.json());

const cars = [
    {id: 1, brand: 'Toyota', model: 'Camry', year: 2021, price: 25000, color: 'Black'},
    {id: 2, brand: 'BMW', model: 'M5', year: 2023, price: 105000, color: 'Blue'},
    {id: 3, brand: 'Honda', model: 'Civic', year: 2019, price: 18000, color: 'White'}
];

app.get('/', (req, res) => {
    res.send('AutoSalon API - ავტოსალონის მართვის სისტემა');
})

app.get('/api/cars', (req, res) => {
    res.status(200).json(cars);
})

app.get('/api/cars/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const carid = cars.find(c => c.id === id);
    if (!carid) {
        res.status(404).end();
    } else {
        res.json(carid);
        res.status(200).end();
    }
})

app.post('/api/cars', (req, res) => {
    const {brand, model} = req.body;
    if (!brand || !model) {
        return res.status(400).json({message: "error: 'ბრენდი და მოდელი სავალდებულოა!"});
    }
    const newcar = {
        id: cars.length ? cars[cars.length - 1].id + 1 : 1,

        brand,
        model
    };
    cars.push(newcar);
    res.status(201).json(newcar);
});

app.patch('/api/cars/:id', (req, res) => {
    const carId = parseInt(req.params.id);
    const car = cars.find(u => u.id === carId);
    if (!car) {
        return res.status(404).json({message: "მანქანა არ არსებობს"});
    }
    if (req.body.year) car.year = req.body.year;
    if (req.body.price) car.year = req.body.price;
    if (req.body.color) car.color = req.body.color;
    res.status(200).json(car);
});

app.delete('/api/cars/:id', (req, res) => {
    const carId = parseInt(req.params.id);
    const carIndex = cars.findIndex(u => u.id === carId);
    if (carIndex === -1) {
        return res.status(404).json({message: "მანქანა ვერ მოიძებნა"});
    }
    cars.splice(carIndex, 1);
    res.status(200).json({message: 'მანქანა წარმატებით გაიყიდა (წაიშალა ბაზიდან)'});

});

app.listen(port, () => {
    console.log(`სერვერი გაეშვა მისამართზე: http://localhost:${port}`);
});
