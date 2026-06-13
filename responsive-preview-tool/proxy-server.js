const http = require('http');
const https = require('https');
const zlib = require('zlib');
const { URL } = require('url');

const PORT = 3000;

function stripSecurityHeaders(headers) {
  const cleaned = { ...headers };
  delete cleaned['content-security-policy'];
  delete cleaned['content-security-policy-report-only'];
  delete cleaned['x-frame-options'];
  delete cleaned['frame-options'];
  delete cleaned['x-content-type-options'];
  delete cleaned['content-security-policy'];
  return cleaned;
}

function injectBaseTag(html, baseHref) {
  if (/<base\s+/i.test(html)) {
    return html;
  }
  return html.replace(/<head[^>]*>/i, (match) => `${match}\n    <base href="${baseHref}">`);
}

function stripMetaSecurity(html) {
  return html.replace(/<meta[^>]+http-equiv=["']?(Content-Security-Policy|X-Frame-Options|Frame-Options)["']?[^>]*>/gi, '');
}

function handleHtmlResponse(proxyRes, headers, targetUrl, res, encoding) {
  const chunks = [];
  proxyRes.on('data', (chunk) => chunks.push(chunk));
  proxyRes.on('end', () => {
    const buffer = Buffer.concat(chunks);
    const decode = (data) => {
      let html = data.toString('utf8');
      html = stripMetaSecurity(html);
      html = injectBaseTag(html, `${targetUrl.origin}/`);
      res.writeHead(proxyRes.statusCode, headers);
      res.end(html);
    };

    if (/gzip/i.test(encoding)) {
      zlib.gunzip(buffer, (err, decoded) => {
        if (err) {
          res.writeHead(500);
          return res.end('Proxy decode error');
        }
        decode(decoded);
      });
    } else if (/deflate/i.test(encoding)) {
      zlib.inflate(buffer, (err, decoded) => {
        if (err) {
          res.writeHead(500);
          return res.end('Proxy decode error');
        }
        decode(decoded);
      });
    } else {
      decode(buffer);
    }
  });
}

const server = http.createServer((req, res) => {
  if (!req.url.startsWith('/proxy?url=')) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    return res.end('Use /proxy?url=https://example.com');
  }

  const urlString = req.url.replace('/proxy?url=', '');
  let targetUrl;
  try {
    targetUrl = new URL(decodeURIComponent(urlString));
  } catch (error) {
    res.writeHead(400, { 'Content-Type': 'text/plain' });
    return res.end('Invalid target URL.');
  }

  const protocol = targetUrl.protocol === 'https:' ? https : http;
  const proxyOptions = {
    method: req.method,
    headers: {
      ...req.headers,
      host: targetUrl.host,
      'accept-encoding': 'gzip,deflate',
    },
  };

  const proxyReq = protocol.request(targetUrl, proxyOptions, (proxyRes) => {
    const headers = stripSecurityHeaders(proxyRes.headers);
    delete headers['content-encoding'];
    delete headers['content-length'];
    headers['access-control-allow-origin'] = '*';

    const contentType = headers['content-type'] || '';
    const encoding = proxyRes.headers['content-encoding'] || '';

    if (/text\/html/i.test(contentType)) {
      handleHtmlResponse(proxyRes, headers, targetUrl, res, encoding);
      return;
    }

    res.writeHead(proxyRes.statusCode, headers);
    proxyRes.pipe(res);
  });

  proxyReq.on('error', (err) => {
    res.writeHead(502, { 'Content-Type': 'text/plain' });
    res.end('Proxy request failed: ' + err.message);
  });

  req.pipe(proxyReq);
});

server.listen(PORT, () => {
  console.log(`Proxy server running at http://localhost:${PORT}`);
  console.log('Use /proxy?url=https://example.com');
});
