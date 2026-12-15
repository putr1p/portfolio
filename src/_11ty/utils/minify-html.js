const htmlmin = require('html-minifier-terser');

// Minify HTML output
module.exports = async (content, outputPath) => {
  if (outputPath && outputPath.indexOf('.html') > -1) {
    let minified = await htmlmin.minify(content, {
      useShortDoctype: true,
      removeComments: true,
      collapseWhitespace: true,
    });
    return minified;
  }
  return content;
}
