// ── Entry point ──────────────────────────────────────────────
import { state } from './state.js';
import { readUrlIntoState, navigation } from "./url-sync.js";
import { renderChips } from "./render.js";
import { bindEvents, loadRemoteData, syncControlsFromState, initBuyhacksAuth } from "./events.js";

readUrlIntoState(state);
// Typed while this module was still loading: the newest wish wins.
const typed = document.getElementById('search-input')?.value.trim();
if (typed) state.searchQuery = typed;
navigation.replace();
renderChips();
syncControlsFromState();
bindEvents();
void loadRemoteData();
void initBuyhacksAuth().catch(() => {});
