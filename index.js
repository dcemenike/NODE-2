const express = require('express');
const app = express()
const port = 6147;
const worldCup = [
    {
        Country: 'Nigeria',
        Player: 'Victor Osimhen',
        Coach: 'Finidi George'
    },
    {
        Country: 'France',
        Player: 'Kylian Mbappe',
        Coach: 'Didier Deschamps'
    },
    {
        Country: 'Brazil',
        Player: 'Neymar Jr.',
        Coach: 'Tite'
    },
    {
        Country: 'Argentina',
        Player: 'Lionel Messi',
        Coach: 'Lionel Scaloni'
    }
]

app.get('/worldcup', (req, res)=>{
    res.send(worldCup)
})
    



app.get('/', (request, response) =>{
    response.send('Welcome to Backend')
    console.log('I have accessed this path');
    
})

app.listen(port, ()=>{
    console.log(`Server rumming on port ${port}`);
    
})