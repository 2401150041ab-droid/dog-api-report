var express = require('express');
var router = express.Router();
const request = require('request');

router.get('/', function(req, res) {

    request(
        'https://dog.ceo/api/breeds/image/random',
        function(error, response, body) {

            if (!error && response.statusCode == 200) {

                const data = JSON.parse(body);

                res.send(
                    '<h1>Dog API</h1>' +
                    '<img src="' +
                    data.message +
                    '" width="500">'
                );
            }
        }
    );

});

module.exports = router;