# Experiment 6 - Express Server with HTML Pages

Each route reads its own HTML file with the `fs` module.

```
npm install
npm start
```

| Route | File |
|-------|------|
| / | views/home.html |
| /about | views/about.html |
| /contact | views/contact.html |
| anything else | views/404.html |

Open http://localhost:3000.

![About page](screenshots/about.png)
