
const http = require('http');

let requestCount = 0;

function getPort() {
  const portArg = process.argv.find((arg) => arg.startsWith('--port='));

  if (!portArg) {
    return 3000;
  }

  const portValue = Number(portArg.split('=')[1]);

  if (!Number.isInteger(portValue) || portValue <= 0) {
    return 3000;
  }

  return portValue;
}

const port = getPort();

const server = http.createServer((req, res) => {
  if (req.url === '/' && req.method === 'GET') {
    requestCount += 1;

    const responseBody = JSON.stringify({
      message: 'Request handled successfully',
      requestCount,
    });

    res.writeHead(200, {
      'Content-Type': 'application/json',
    });

    res.end(responseBody);
    return;
  }

  res.writeHead(404, {
    'Content-Type': 'application/json',
  });

  res.end(
    JSON.stringify({
      message: 'Not Found',
    }),
  );
});

server.listen(port, () => {
  
  console.log(`Server is running on http://localhost:${port}`);
});