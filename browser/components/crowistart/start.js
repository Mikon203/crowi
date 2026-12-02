/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

"use strict";

const SEARCH_ENGINES = {
  google: {
    action: "https://www.google.com/search",
    param: "q",
  },
  ddg: {
    action: "https://duckduckgo.com/",
    param: "q",
  },
  brave: {
    action: "https://search.brave.com/search",
    param: "q",
  },
  wikipedia: {
    action: "https://en.wikipedia.org/w/index.php",
    param: "search",
  },
  youtube: {
    action: "https://www.youtube.com/results",
    param: "search_query",
  },
};

const ENGINE_STORAGE_KEY = "crowi.start.engine";

function readSavedEngine() {
  try {
    return window.localStorage.getItem(ENGINE_STORAGE_KEY);
  } catch (e) {
    return null;
  }
}

function saveEngine(engineId) {
  try {
    window.localStorage.setItem(ENGINE_STORAGE_KEY, engineId);
  } catch (e) {
    // The selected engine still works for this tab.
  }
}

function applyEngine(engineId) {
  const engine = SEARCH_ENGINES[engineId] || SEARCH_ENGINES.google;
  const form = document.getElementById("search");
  const query = document.getElementById("query");

  form.action = engine.action;
  query.name = engine.param;
}

function updateClock() {
  const clock = document.getElementById("clock");
  clock.textContent = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date());
}

function setupSearch() {
  const selector = document.getElementById("engine-selector");
  const savedEngine = readSavedEngine();
  selector.value = SEARCH_ENGINES[savedEngine] ? savedEngine : "google";
  applyEngine(selector.value);

  selector.addEventListener("change", () => {
    applyEngine(selector.value);
    saveEngine(selector.value);
  });

  document.getElementById("search").addEventListener("submit", event => {
    if (!document.getElementById("query").value.trim()) {
      event.preventDefault();
    }
  });
}

function init() {
  updateClock();
  setInterval(updateClock, 1000);
  setupSearch();
}

init();
