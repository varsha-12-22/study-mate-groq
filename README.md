# StudyMate AI – Groq-Powered Academic Assistant

StudyMate AI is a document-aware academic assistant that generates structured
exam-ready answers from student notes, PDFs, PPTs, images, and typed questions
using Groq LLM inference.

Supports multiple study modes including explanation, revision summaries,
exam-style answers, and doubt clarification.

## Features

- Multi-mode academic response generation
- PDF, DOCX, PPTX parsing
- OCR using Tesseract.js
- Diagram rendering with Mermaid.js
- Structured revision flashcards
- Vision + text LLM prompting with Groq
- Secure API handling using Netlify Functions

## Modes

Explain  
Exam Answer  
Revision  
Doubt Clarifier

## Tech Stack

HTML  
CSS  
JavaScript  
Groq API  
PDF.js  
Mammoth.js  
JSZip  
Tesseract.js  
Mermaid.js  
Netlify Functions

## Deployment

Deploy instantly via Netlify:

https://app.netlify.com/drop

## Environment Variable Setup

Add inside Netlify dashboard:

GROQ_API_KEY=your_api_key_here