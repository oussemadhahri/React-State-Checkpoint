# My App

This is a React application created using Create React App. The application displays product information in a card format using React-Bootstrap components.

## Project Structure

```
my-app
├── public
│   ├── index.html
│   └── manifest.json
├── src
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   ├── index.css
│   ├── reportWebVitals.js
│   └── setupTests.js
├── package.json
├── .gitignore
└── README.md
```

## Features

- Displays product information including name, price, description, and image.
- Uses React-Bootstrap for responsive design and styling.
- Includes a greeting message based on the user's name.

## Installation

To install the necessary dependencies, run the following command:

```
npm install react-bootstrap bootstrap
```

## Usage

1. Clone the repository.
2. Navigate to the project directory.
3. Run `npm start` to start the development server.
4. Open your browser and go to `http://localhost:3000` to view the application.

## Components

- **App.js**: The root component that imports product data and individual components for displaying product information.
- **product.js**: Contains a JSON object representing a product with properties such as name, price, description, and image URL.
- **Name.js**: Displays the product name.
- **Price.js**: Displays the product price.
- **Description.js**: Displays the product description.
- **Image.js**: Displays the product image.

## License

This project is licensed under the MIT License.