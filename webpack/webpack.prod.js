const { merge } = require("webpack-merge");
const common = require("./webpack.common.js");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const path = require("path");

module.exports = merge(common, {
    mode: "production",
    output: {
        filename: "bundle.[contenthash].js",
        path: path.resolve(__dirname, "../dist"),
        publicPath: "./"
    },
    plugins: [
        new MiniCssExtractPlugin({
            filename: "styles.[contenthash].css"
        })
    ]
});
