import express from 'express'
import cors from 'cors'
import songsRouter from './routers/songsRouter.js'
import genresRouter from './routers/genresRouter.js'
import errorsHandler from './middlewares/errorsHandler.js';
import notFound from './middlewares/notFound.js';

// set up server
const app = express();
const PORT = 3000;

// middlewares
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.static('public'))

app.use(express.json());

// prima route
app.get('/', (req, res) => {
    res.send('This is the Homepage');
})

// registrazione router
app.use('/songs', songsRouter);
app.use('/genres', genresRouter);

// middlewares
app.use(errorsHandler)
app.use(notFound)

// start server
app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));