module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy({"src/assets": "assets"});

  eleventyConfig.addCollection("autofiction", c => c.getFilteredByTag("autofiction").sort((a,b)=>(a.data.order||0)-(b.data.order||0)));
  eleventyConfig.addCollection("memoir", c => c.getFilteredByTag("memoir").sort((a,b)=>(a.data.order||0)-(b.data.order||0)));
  eleventyConfig.addCollection("speeches", c => c.getFilteredByTag("speech").sort((a,b)=> b.date - a.date));
  eleventyConfig.addCollection("poems", c => c.getFilteredByTag("poem").sort((a,b)=> b.date - a.date));
  eleventyConfig.addCollection("stories", c => c.getFilteredByTag("story").sort((a,b)=> b.date - a.date));
  eleventyConfig.addCollection("essays", c => c.getFilteredByTag("essay").sort((a,b)=> b.date - a.date));

  // Simple date formatter filter
  eleventyConfig.addFilter("fmtDate", function(dateObj, fmt = "yyyy-MM-dd") {
    if(!dateObj) return "";
    try {
      const d = new Date(dateObj);
      if(fmt === "yyyy") return String(d.getUTCFullYear());
      if(fmt === "yyyy-MM-dd") {
        const y = d.getUTCFullYear();
        const m = String(d.getUTCMonth()+1).padStart(2,"0");
        const day = String(d.getUTCDate()).padStart(2,"0");
        return `${y}-${m}-${day}`;
      }
      return d.toISOString();
    } catch(e) { return ""; }
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "docs" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk"
  };
};
