(function (global) {
  "use strict";

  const escapeHtml = (value) =>
    value.replace(/[&<>"]/g, (ch) => {
      switch (ch) {
        case "&":
          return "&amp;";
        case "<":
          return "&lt;";
        case ">":
          return "&gt;";
        case '"':
          return "&quot;";
        default:
          return ch;
      }
    });

  const formatInline = (value) => {
    let output = escapeHtml(value);
    output = output.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    output = output.replace(/\*(.+?)\*/g, "<em>$1</em>");
    return output;
  };

  const parse = (markdown) => {
    if (markdown == null) {
      return "";
    }

    const lines = String(markdown).replace(/\r\n/g, "\n").split("\n");
    let html = "";
    let inList = false;

    const closeList = () => {
      if (inList) {
        html += "</ul>";
        inList = false;
      }
    };

    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];

      if (/^\s*$/.test(line)) {
        closeList();
        continue;
      }

      const headingMatch = /^(#{1,6})\s+(.*)$/.exec(line);
      if (headingMatch) {
        closeList();
        const level = headingMatch[1].length;
        html += `<h${level}>${formatInline(headingMatch[2])}</h${level}>`;
        continue;
      }

      const listMatch = /^[-*]\s+(.*)$/.exec(line);
      if (listMatch) {
        if (!inList) {
          html += "<ul>";
          inList = true;
        }
        html += `<li>${formatInline(listMatch[1])}</li>`;
        continue;
      }

      closeList();
      html += `<p>${formatInline(line)}</p>`;
    }

    closeList();
    return html;
  };

  global.marked = global.marked || {};
  global.marked.parse = parse;
})(window);
