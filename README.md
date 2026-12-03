# AI Quiz Client

A React Native learning app for multiple-choice programming quizzes, originally developed with a separate AI question-generation API.

## Features

- Six programming topics: HTML, CSS, JavaScript, TypeScript, React and React Native.
- Three difficulty selections for the original API.
- Four answer choices, correct/incorrect feedback and next-question navigation.
- React Navigation and Redux Toolkit for navigation and application state.

## Demo

The portfolio demo uses static Turkish sample questions instead of a live AI service. Difficulty selection is preserved, but it does not change the static demo questions. No API key or paid service is required.

[GitHub Pages demo](https://serkan1s.github.io/ai-quiz-client/) (available after successful deployment).

## Screenshots

Captured from the running web demo.

<img src="screenshots/topics.png" width="220" alt="topics"> <img src="screenshots/difficulty.png" width="220" alt="difficulty"> <img src="screenshots/question.png" width="220" alt="question"> <img src="screenshots/answer.png" width="220" alt="answer">

## Stack

React Native 0.71, Expo SDK 48, React 18, React Navigation and Redux Toolkit.

## Local development

Use a compatible legacy Node.js and Expo environment:

```sh
npm ci --legacy-peer-deps
npm start
```

To use the original API integration, set `expo.extra.apiUrl` in `app.json` to a reachable backend URL. Do not embed an OpenAI API key in the client. The historical backend requires a credential audit and security improvements before deployment.

## History

The original project and Git commit history are preserved. Portfolio documentation, an explicit offline sample mode, and deployment automation are later additions. Current native-device compatibility is not verified.
