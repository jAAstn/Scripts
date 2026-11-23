// ─────────────────────────────────────────────────────────────────────────────
//  src/state.js
//  The few mutable values that several modules read and write.
//  These were plain module-level `let`s in the monolith. Because the feature
//  modules now live in separate files, they share one small object instead of
//  a single closure scope.
// ─────────────────────────────────────────────────────────────────────────────

export const S = {
  downloaded: null,
  marksRevSeen: undefined,
  viewed: null,
  folderAskShown: false,
  blCookieRepaired: '',
  cfSlowUntil: 0,
  pageStep: 42,
  lookupRunning: false,
  infiniteState: null,
  fwState: null,
  selectMode: false,
  batchRunning: false,
  batchStop: false,
  batchStatus: '',
  popupState: null,
};
