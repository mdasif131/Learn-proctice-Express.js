const express = require('express');
const multer = require('multer');
const path = require('path');
const app = express();

// File upload directory
const UPLOAD_FOLDER = 'uploads/';
// define the storage engine
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_FOLDER); // Set the destination folder
  },
  filename: (req, file, cd) => {
    // Important file.pdf => improtant-file-12333.pdf
    const fileExt = path.extname(file.originalname);
    const fileName =
      file.originalname.replace(fileExt, '').toLowerCase().split('').join('-') +
      '-' +
      Date.now() +
      fileExt;

    cd(null, fileName); // Set the file name
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 1000000, // 1000000 bytes = 1 MB
  },
  fileFilter: (req, file, cb) => {
    if (file.fieldname === 'avatar') {
      if (
        file.mimetype === 'image/png' ||
        file.mimetype === 'image/jpg' ||
        file.mimetype === 'image/jpeg'
      ) {
        cb(null, true); // Accept the file
      } else {
        cb(
          new Error('Only .png, .jpg and .jpeg format allowed for avatar!'),
          false
        );
      }
    } else if (file.fieldname === 'doc') {
      if (file.mimetype === 'application/pdf') {
        cb(null, true); // Accept the file
      } else {
        cb(new Error('Only .pdf format allowed for doc!'), false);
      }
    } else {
      cb(new Error('Invalid field name. Only "avatar" and "doc" allowed.'));
    }
  },
});

//Single file upload
// app.post('/', upload.single('avatar'), (req, res) => {
//   console.log(req.file); // File metadata
//   res.send('File uploaded successfully!');
// });

// Multiple files upload
// app.post('/', upload.array('avatar', 3), (req, res) => {
//   console.log(req.file); // File metadata
//   res.send('File uploaded successfully!');
// });

// Multiple files upload with different field names
// app.post(
//   '/',
//   upload.fields([
//     { name: 'avatar', maxCount: 1 },
//     { name: 'galery', maxCount: 2 },
//   ]),
//   (req, res) => {
//     console.log(req.file); // File metadata
//     res.send('File uploaded successfully!');
//   }
// );

// form data name import
// app.post('/', upload.none(), (req, res) => {
//   console.log(req.body); // Form data
//   res.send('Form data received successfully!');
// });

// File upload validation in server side
// app.post('/', upload.single('avatar'), (req, res) => {
//   console.log(req.file); // File metadata
//   res.send('File uploaded successfully!');
// });

// Multiple files validation in server side
app.post(
  '/',
  upload.fields([
    { name: 'avatar', maxCount: 1 },
    { name: 'doc', maxCount: 1 },
  ]),
  (req, res) => {
    res.send('File uploaded successfully!');
  }
);

// deffault error handler
app.use((err, req, res, next) => {
  if (err) {
    if (err instanceof multer.MulterError) {
      res.status(500).send('There was an upload error!');
    } else {
      res.status(500).send(err.message);
    }
  } else {
    res.sen('success');
  }
});

app.listen(3000, () => {
  console.log('Server started on http://localhost:3000');
});
