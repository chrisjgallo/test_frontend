# test_frontend

Plain HTML/CSS/JS talking to [test_backend](https://github.com/chrisjgallo/test_backend).
No build step, no dependencies -- a small Node server hands out the files in `public/`.

## Run

Start the backend first, then:

```bash
npm start          # or: node server.js
```

Open <http://localhost:3000>.

| Variable   | Default                 | Purpose                       |
| ---------- | ----------------------- | ----------------------------- |
| `PORT`     | `3000`                  | Port to bind                  |
| `API_URL`  | `http://localhost:4000` | Where the backend is listening |

`API_URL` is injected into the page at request time via a generated `/config.js`,
which is why there is no build step to configure.

## Layout

```
server.js           static file server + /config.js
public/index.html   markup
public/styles.css   styles (light + dark)
public/app.js       fetch calls and rendering
```

The header dot turns green when the API answers and red when it doesn't -- handy for
confirming the two halves are actually talking.
