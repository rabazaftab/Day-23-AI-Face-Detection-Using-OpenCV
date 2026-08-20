# AI Face Detection App

A computer vision web application that detects human faces in uploaded images using OpenCV.

## Features

- Upload JPG, JPEG, and PNG images
- Detect one or multiple faces
- Draw bounding boxes around detected faces
- Display the total number of faces detected
- Image preview before processing
- Drag and drop support
- Responsive web interface

## Tech Stack

### Backend
- Python
- FastAPI
- OpenCV
- NumPy

### Frontend
- HTML
- CSS
- JavaScript

## Project Structure

```text
Face Detection App/
│
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   ├── script.js
│   └── results/
│
└── uploads/