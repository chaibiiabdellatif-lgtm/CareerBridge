/* DOM presentation localization. Stored IDs, answers and user input are never rewritten. */
(function () {
  "use strict";
  if (!window.CBLang) return;
  var translatedAttributes = ["placeholder", "title", "aria-label", "aria-description", "aria-placeholder", "alt"];
  var observer = null;

  function skipped(element) {
    return element && element.closest && element.closest("script, style, textarea, code, pre, kbd, samp, .mono, .brand, [data-i18n-ignore], [data-user-name], [data-user-email], [data-user-initials]");
  }
  function translateTextNode(node) {
    if (!node || skipped(node.parentElement)) return;
    var source = node.nodeValue;
    var parent = node.parentElement;
    /* A translated option label must never become the submitted canonical value. */
    if (parent && parent.tagName === "OPTION" && !parent.hasAttribute("value")) {
      parent.setAttribute("value", CBLang.normalize(source));
    }
    var translated = CBLang.t(source);
    if (translated !== source) node.nodeValue = translated;
  }
  function translateAttributes(element) {
    if (!element || !element.getAttribute || skipped(element)) return;
    translatedAttributes.forEach(function (attribute) {
      if (!element.hasAttribute(attribute)) return;
      var source = element.getAttribute(attribute);
      var translated = CBLang.t(source);
      if (translated !== source) element.setAttribute(attribute, translated);
    });
    if (element.tagName === "META" && element.getAttribute("name") === "description") {
      var content = element.getAttribute("content") || "";
      var translatedContent = CBLang.t(content);
      if (translatedContent !== content) element.setAttribute("content", translatedContent);
    }
  }
  function translateTree(root) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) { translateTextNode(root); return; }
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE && root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) return;
    if (root.nodeType === Node.ELEMENT_NODE) {
      if (skipped(root)) return;
      translateAttributes(root);
    }
    var scope = root;
    var walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        return skipped(node.parentElement) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    textNodes.forEach(translateTextNode);
    if (scope.querySelectorAll) {
      scope.querySelectorAll("*").forEach(function (element) {
        if (!skipped(element)) translateAttributes(element);
      });
    }
  }
  function translateDocument() {
    translateAttributes(document.querySelector("meta[name='description']"));
    var title = document.querySelector("title");
    if (title) translateTextNode(title.firstChild);
    translateTree(document.body);
    document.documentElement.classList.remove("cb-i18n-loading");
    document.documentElement.classList.add("cb-i18n-ready");
    document.documentElement.dataset.i18nReady = "true";
  }
  function startObserver() {
    if (observer || CBLang.get() !== "ar") return;
    observer = new MutationObserver(function (records) {
      records.forEach(function (record) {
        if (record.type === "characterData") translateTextNode(record.target);
        else if (record.type === "attributes") translateAttributes(record.target);
        else Array.from(record.addedNodes).forEach(translateTree);
      });
    });
    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: translatedAttributes.concat(["content"])
    });
  }
  function restoreLanguageFocus() {
    var shouldFocus = false;
    try {
      shouldFocus = sessionStorage.getItem(CBLang.focusKey) === "true";
      sessionStorage.removeItem(CBLang.focusKey);
    } catch (error) { /* no-op */ }
    if (!shouldFocus) return;
    var button = document.querySelector("[data-action='toggle-language']");
    if (button) button.focus({ preventScroll: true });
  }
  function initialize() {
    if (CBLang.get() === "ar") {
      translateDocument();
      startObserver();
    } else {
      document.documentElement.classList.remove("cb-i18n-loading");
      document.documentElement.classList.add("cb-i18n-ready");
      document.documentElement.dataset.i18nReady = "true";
    }
    restoreLanguageFocus();
  }

  CBLang.refresh = function () { if (CBLang.get() === "ar") translateDocument(); };
  CBLang.translateTree = translateTree;
  if (document.readyState === "complete") initialize();
  else document.addEventListener("DOMContentLoaded", initialize, { once: true });
}());
