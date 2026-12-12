// Removes the house emoji from the "Home" link in the breadcrumb trail.
(function () {
  function run() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var targets = [];
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (parent && (parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE')) continue;
      if (node.nodeValue.indexOf('\uD83C\uDFE0') !== -1) targets.push(node);
    }
    targets.forEach(function (n) {
      n.nodeValue = n.nodeValue.replace(/\uD83C\uDFE0\uFE0F?\s*/g, '');
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
