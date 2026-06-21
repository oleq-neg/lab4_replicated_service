const http = require('http');

const dictionary = {
  'dog': 'A domesticated carnivorous mammal that typically has a long snout',
  'cat': 'A small domesticated carnivorous mammal with soft fur',
  'horse': 'A large plant-eating domesticated mammal with solid hoofs',
  'bird': 'A warm-blooded egg-laying vertebrate with feathers and wings',
  'fish': 'A limbless cold-blooded vertebrate animal with gills',
  'lion': 'A large tawny-colored cat that lives in prides in Africa',
  'tiger': 'A large solitary cat with a yellow-brown coat striped with black'
};

const server = http.createServer((req, res) => {
  // Endpoint для readinessProbe
  if (req.url === '/ready') {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('OK');
    return;
  }

  const word = req.url.substring(1).toLowerCase();
  const meaning = dictionary[word] || `Definition for "${word}" not found`;
  
  res.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
  res.end(meaning + '\n');
  
  console.log(`Request: ${req.url} -> ${word}`);
});

server.listen(8080, '0.0.0.0', () => {
  console.log('Dictionary server listening on 8080');
});