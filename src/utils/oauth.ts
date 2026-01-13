import express, { Request, Response } from 'express';
import axios from 'axios';

const app = express();

app.set('view engine', 'ejs');
let access_token = '';

app.get('/', function (req: Request, res: Response) {
  const clientID = '9e15217cce244512f12e';
  res.render('pages/index', { client_id: clientID });
});

const port = process.env.PORT || 2400;
app.listen(port, () => console.log('App listening on port ' + port));

// This is the client ID and client secret that you obtained
// while registering on github app

const clientID = '9e15217cce244512f12e';
const clientSecret = '4b22b19305b352254c0c9d6170035264b9a73f63';

// Declare the callback route
app.get('/github/callback', (req: Request, res: Response) => {
  // The req.query object has the query params that were sent to this route.
  const requestToken = req.query.code as string;

  axios({
    method: 'post',
    url: `https://github.com/login/oauth/access_token?client_id=${clientID}&client_secret=${clientSecret}&code=${requestToken}`,
    // Set the content type header, so that we get the response in JSON
    headers: {
      accept: 'application/json',
    },
  }).then((response: any) => {
    access_token = response.data.access_token;
    res.redirect('/success');
  });
});

app.get('/success', function (req: Request, res: Response) {
  axios({
    method: 'get',
    url: `https://api.github.com/user`,
    headers: {
      Authorization: 'token ' + access_token,
    },
  }).then((response: any) => {
    res.render('pages/success', { userData: response.data });
  });
});
