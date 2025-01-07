const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports =
{
	mode: 'development',
	entry: './src/index.js',
	output:
	{
		path: path.resolve(__dirname, 'dist'),
		filename: 'bundle.js',
		clean: true
	},
	module:
	{
		rules:
		[
			{
				test: /\.css$/i,
				use: ['style-loader', 'css-loader']
			}
		]
	},
	devServer:
	{
		static:
		{
			directory: path.join(__dirname, 'dist'),
		},
		compress: true,
		port: 3000,
		hot: true
	},
	plugins:
	[
		new HtmlWebpackPlugin
		({
			template: './public/index.html'
		}),
		new CopyWebpackPlugin
		({
			patterns:
			[
				{
					from: "public/assets",
					to: "assets"
				}
			]
		})
	]
};