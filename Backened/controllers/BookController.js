const Book = require('../model/BookModel')
const express = require("express");



exports.getAllBooks = async (req, res) => {
try{
    const books = await Book.find();

  res.status(200).json({
    status: 'success',
    results: books.length,
    data: {
      books
    }
  })
}catch (err){
  res.status(400).json({
    status: "fail",
    message: err
  })

}

};
exports.addBook = async (req, res) => {
  try{
    const newBook = await Book.create(req.body)

    res.status(201).json({
      status: 'success',
      data: {
        newBook : newBook
      }
    })

  } catch(err){
    res.status(400).json({
    status: "fail",
    message: err
  })
  }


};
exports.getBook = async (req, res) => {
  try{
    const book = await Book.findById(req.params.id)

    res.status(200).json({
      status: "success",
      data: {
        book
      }
    })
  }  catch(err){
    res.status(400).json({
    status: "fail",
    message: err
  })
  }

};
exports.editBook = async (req, res) => {
try {
  const book = await Book.findByIdAndUpdate(req.params.id , req.body ,{
      new: true,
      runValidators: true,
  })

  res.status(200).json({
    status: "success",
    data : {
      book
    }
  })

}  catch(err){
    res.status(400).json({
    status: "fail",
    message: err
  })
  }
};
exports.deleteBook = async (req, res) => {
try {
    await Book.findByIdAndDelete(req.params.id)

res.status(204).json({
  status : "success",
  data : null
})
}  catch(err){
    res.status(400).json({
    status: "fail",
    message: err
  })
  }
};
