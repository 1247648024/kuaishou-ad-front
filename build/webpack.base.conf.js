'use strict'
const path = require('path')
const utils = require('./utils')
const config = require('../config')
const vueLoaderConfig = require('./vue-loader.conf')
const { VueLoaderPlugin } = require('vue-loader')
const CopyPlugin = require("copy-webpack-plugin");

//并发构建
const HappyPack = require('happypack')
const os = require('os')
const happyThreadPool = HappyPack.ThreadPool({ size: os.cpus().length })

const webpack = require('webpack')
function resolve(dir) {
  return path.join(__dirname, '..', dir)
}

const createLintingRule = () => ({
  test: /\.(js|vue)$/,
  loader: 'eslint-loader',
  enforce: 'pre',
  include: [resolve('src'), resolve('test')],
  options: {
    formatter: require('eslint-friendly-formatter'),
    emitWarning: !config.dev.showEslintErrorsInOverlay
  }
})

module.exports = {
  mode: 'none',
  context: path.resolve(__dirname, '../'),
  entry: {
    app: './src/main.js'
  },
  output: {
    path: config.build.assetsRoot,
    filename: '[name].js',
    publicPath: process.env.NODE_ENV === 'production'
      ? config.build.assetsPublicPath
      : config.dev.assetsPublicPath
  },
  plugins: [
    new webpack.ProvidePlugin({
      $: 'jquery',
      jQuery: 'jquery',
      'windows.jQuery': 'jquery'
    }),
    new VueLoaderPlugin(),
    new CopyPlugin([
      {
        from: "public",
        to: "public"
      },
    ]),
    new HappyPack({
      loaders: [{
        id: 'babel',
        loader: 'babel-loader',
        options: {
          babelrc: true,
          cacheDirectory: true
        }
      }],
      threadPool: happyThreadPool
    })
  ],
  resolve: {
    extensions: ['.js', '.vue', '.json'],
    alias: {
      'vue$': 'vue/dist/vue.esm.js',
      '@': require("path").resolve(__dirname, "../src"),
    }
  },
  module: {
    rules: [
      //...(config.dev.useEslint ? [] : []),
      {
        test: /\.vue$/,
        loader: 'vue-loader',
        options: vueLoaderConfig
      },
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: ['babel-loader']
      },
      //   test: /\.js$/,
      //  // loader: 'babel-loader',
      //   //include: [resolve('src'), resolve('static/editor/js'), resolve('node_modules/webpack-dev-server/client')]
      //   //loaders: 'happypack/loader?id=babel',
      //   use: {loader:"babel-loader", options:{presets:["@babel/preset-env"]}},
      //   exclude: /node_modules/,
      //   include: [resolve('src'), resolve('test'), resolve('node_modules/webpack-dev-server/client')],
      //   // options: {
      //   //   sourceMap: true,
      //   //   presets:["@babel/preset-env"]
      //   // }

      {
        test: /\.(png|jpe?g|gif|svg)(\?.*)?$/,
        loader: 'url-loader',
        options: {
          limit: 10000,
          name: utils.assetsPath('img/[name].[hash:7].[ext]')
        }
      },
      {
        test: /\.(mp4|webm|ogg|mp3|wav|flac|aac)(\?.*)?$/,
        loader: 'url-loader',
        options: {
          limit: 10000,
          name: utils.assetsPath('media/[name].[hash:7].[ext]')
        }
      },
      {
        test: /\.(woff2?|eot|ttf|otf)(\?.*)?$/,
        loader: 'url-loader',
        options: {
          limit: 10000,
          name: utils.assetsPath('fonts/[name].[hash:7].[ext]')
        }
      },

      // {
      //   test: /\\\\\\\\.css$/,
      //   loader: 'stylecss'
      // },
      // {
      //   test: /\\\\\\\\.(eot|woff|woff2|ttf)([\\\\\\\\?]?.*)$/,
      //   loader: "file"
      // },
      // {
      //   test: /.md$/,
      //   loader: 'text-loader'
      // },
      // {
      //   test: /\.sass$/,
      //   loader: ['style', 'css', 'sass']
      // },
    ]
  },
  node: {
    // prevent webpack from injecting useless setImmediate polyfill because Vue
    // source contains it (although only uses it if it's native).
    setImmediate: false,
    // prevent webpack from injecting mocks to Node native modules
    // that does not make sense for the client
    dgram: 'empty',
    fs: 'empty',
    net: 'empty',
    tls: 'empty',
    child_process: 'empty'
  },
}
