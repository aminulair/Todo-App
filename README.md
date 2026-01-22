# Todo App

Live demo  
https://aminulair.github.io/Todo-App/

A simple interactive todo app built with Vanilla JavaScript.  
It supports adding, deleting, completing tasks and saves data in the browser using localStorage.

## Features
- Add new todos
- Mark todos as complete or undo
- Delete todos
- Data is saved after refresh
- No frameworks, only plain JavaScript

## Tech stack
- HTML
- CSS
- Vanilla JavaScript
- Browser localStorage

## How it works
The app uses one main state array called `todos`.  
Every action follows the same flow:

User action  
Update the `todos` array  
Save to localStorage  
Re render the UI

This keeps the code simple and avoids bugs.

## Project structure
