const cheerio = require('cheerio')
const request = require('request');

request('https://google.com', (err, res, body) => {
    if(!err && res.statusCode === 200) {
        let $ = cheerio.load(body);
        //console.log(body)
        console.log(body)
    }
})