const express = require("express");
const mongoose = require("mongoose");
const Books = require('./booksSchema');
const connectDB = require('./MongodbConnect');
const cors = require('cors');

console.log("Server2k25");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());

app.get('/', function (req, res) {
  console.log("this is default");
  res.send("This is default");
});

app.get('/about', function (req, res) {
  res.send("mongodb express React and mongoose app, React runs in another application");
  Books.countDocuments().exec()
    .then(count => {
      console.log("Total documents Count before addition:", count);
    })
    .catch(err => {
      console.error(err);
    });
});

app.get('/allbooks', async (req, res) => {
  try {
    const d = await Books.find();
    return res.json(d);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.get('/getbook/:id', async (req, res) => {
  try {
    let id = req.params.id;
    let book = await Books.findById(id);
    if (book) {
      console.log("found book " + book);
      res.json(book);
    } else {
      console.log("No book found or Error");
      res.status(404).json({ error: "Book not found" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/addbooks', function (req, res) {
  console.log("Ref", req.body);
  let newbook = new Books(req.body);
  console.log("newbook->", newbook);
  newbook.save()
    .then(todo => {
      res.status(200).json({ 'books': 'book added successfully' });
    })
    .catch(err => {
      res.status(400).send('adding new book failed');
    });
});

app.post('/updatebook/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const update = {
      booktitle: req.body.booktitle,
      PubYear: req.body.PubYear,
      author: req.body.author,
      Topic: req.body.Topic,
      formate: req.body.formate
    };

    console.log("Update request:", { id, update });

    const updatedBook = await Books.findByIdAndUpdate(
      id,
      { $set: update },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedBook) {
      return res.status(404).json({ error: 'Book not found' });
    }

    return res.status(200).json({
      message: 'Book updated successfully',
      book: updatedBook
    });
  } catch (err) {
    console.error('Update error:', err);
    return res.status(500).json({
      error: 'Failed to update book',
      details: err.message
    });
  }
});

app.post('/deleteBook/:id', async (req, res) => {
  try {
    const id = req.params.id;
    console.log("Deleting book:", id);
    const deletedBook = await Books.findByIdAndDelete(id);

    if (!deletedBook) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.status(200).send('Book Deleted');
  } catch (err) {
    console.error('Delete error:', err);
    res.status(500).json({ error: 'Failed to delete book', details: err.message });
  }
});

(async () => {
  await connectDB();
  app.listen(5000, () => console.log('Server running on port 5000'));
})();
