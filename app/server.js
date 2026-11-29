const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(__dirname, 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });

app.get('/', (req,res) => {
    const files = fs.readdirSync(uploadDir);

    const photos = files.map(file => `<img src="/uploads/${file}" width="200" style="margin:10px;">`).join('');

    res.send(`<html>
        <style>
            body {
            font-family: TNR, sans;
            }

            nav {
            position: sticky;
            top: 1;
            background-color: Turquoise;
            }

            h1 {
            font--family: TNR, sans-serif;
            position: sticky
            top: 0;}
        </style>
        
        <body>
        <center>

        <h1><i>PhotoShare</i></h1>
        
        <nav>
            <a href="#home">Home</a> <padding= 50 px> | </padding>
            <a href="#upload">Upload</a> <padding= 50 px> | </padding>
            <a href="#gallery">Show Uploads</a>
        </nav>
        
        <hr>

        <main>
            <section id="home">
                <form action="/upload" method="POST" enctype="multipart/form-data">
                <input type="file" name="photo" accept="image/*" required>
                <button type="submit">Upload Photo</button>
            </form>

            <h3>Community Photos</h3>
            ${photos}
            </section>
        <hr>
            <section id="upload">
                <h2>Upload Your Photo</h2>
                <form action="/upload" method="POST" enctype="multipart/form-data">
                <input type="file" name="photo" accept="image/*" required>
                <button type="submit">Upload Photo</button>
            </section>
        <hr>
            <section id="gallery">
                <h2>Uploaded Photos</h2>
                ${photos}
            </section>
        </center>
        </body> </html>
        </main>
        `)
});

app.get('/health', (req,res) => {
    res.status(200).json({
        status:'OK',
        application:'Photoshare'
    });
});

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, 'uploads'));
    },
    filename: (req, file, cb) => {
        const uniqueName = `${Date.now()}${path.extname(file.originalname)}`;
        cb(null, uniqueName);
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')){
            cb(null, true);
        } else {
            cb(new Error('only image files are allowed'));
        }
    }
});

app.use('/uploads', 
    express.static(uploadDir));

app.post('/upload', upload.single('photo'), (req, res) => {
    if (!req.file) {
        return res.status(400).send('No photo uploaded');
    }
    res.redirect('/');
})

if (require.main === module) {
app.listen(port, '0.0.0.0', () => {
    console.log(`Application, (PhotoShare) is running on port ${port}`);
});
}

module.exports = app;