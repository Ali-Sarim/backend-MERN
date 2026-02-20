import express from 'express'
import path from 'path'
import { fileURLToPath } from 'node:url'



const app = express();

// __dirname fix
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)


app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname,'public')));


app.set('view engine','ejs');



app.get('/', (req, res) => {
  res.render('index')
  
})


app.get('/profile/:username', (req, res) => {
  res.send(`welcome ${req.params.username}`);
  
})

app.get('/about/:username/:age',(req,res)=>{
    res.send(`welcome ${req.params.username}, of age ${req.params.age}`);
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})