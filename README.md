# Task Priority Engine

A lightweight task scheduling web application that organizes tasks based on deadlines and priority.

---

## Overview

This project focuses on building a simple system that prioritizes tasks logically rather than just listing them. Tasks are automatically arranged so that urgent and important work appears first.

---

## Features

* Add tasks with deadline and priority
* Automatic sorting:

  * Earlier deadlines are prioritized
  * Higher priority tasks are preferred when deadlines match
* Dynamic UI rendering based on current state
* Simple and responsive interface

---

## Tech Stack

* HTML
* CSS
* JavaScript

---

## How It Works

Each task consists of:

* Name
* Deadline
* Priority level

Tasks are stored in an array and sorted using:

* Date comparison (`Date.getTime()`)
* Priority comparison when deadlines are equal

The UI is re-rendered whenever the task list changes, ensuring consistency between data and display.

---

## Project Structure

```
/task-priority-engine
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## Future Improvements

* Task deletion functionality
* Highlight overdue tasks
* Visual indicators for priority levels
* Enhanced input handling

---

## Purpose

This project was built to explore:

* state-driven rendering
* DOM manipulation
* logic-based task prioritization

---
