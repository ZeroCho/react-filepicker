const path = require('path');
const webpack = require('webpack');

const rules = [
  { test: /\.jsx?$/, exclude: /node_modules/, use: 'babel-loader' },
  {
    test: /\.css$/,
    use: ['style-loader', { loader: 'css-loader', options: { modules: { namedExport: false }, importLoaders: 1 } }],
  },
];

module.exports = [
  { name: 'library', entry: './src/ReactFilepicker.jsx', filename: 'react-filepicker.js' },
  { name: 'demo', entry: './src/demo.jsx', filename: 'demo.js' },
].map(({ name, entry, filename }) => ({
  name,
  mode: 'production',
  entry,
  devtool: 'source-map',
  resolve: { extensions: ['.js', '.jsx', '.json'] },
  module: { rules },
  plugins: [new webpack.ProvidePlugin({ filepicker: 'filepicker-js', 'window.filepicker': 'filepicker-js' })],
  output: {
    path: path.join(__dirname, 'dist'),
    filename,
    library: name === 'library' ? { type: 'commonjs2' } : undefined,
  },
}));
