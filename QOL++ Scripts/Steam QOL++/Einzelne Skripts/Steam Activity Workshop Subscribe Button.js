// ==UserScript==
// @name         Steam Activity Workshop Subscribe Button
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      3.0.0
// @description  Subscribe/Unsubscribe direkt im Steam-Aktivitätsfeed
// @match        https://steamcommunity.com/id/*/home*
// @match        https://steamcommunity.com/profiles/*/home*
// @run-at       document-idle
// @icon         https://www.google.com/s2/favicons?sz=64&domain=steamcommunity.com
// @tag          Eigene Scripts
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const ITEM_SELECTOR = '.blotter_workshopitempublished';
  const MARK = 'data-freebuff-subscribe-added';
  const BUTTON_CLASS = 'freebuff-subscribe-button';

  const states = new WeakMap();

  function getSessionId() {
    // Auf manchen Steam-Seiten ist die ID als globale Variable vorhanden.
    if (
      typeof window.g_sessionID === 'string' &&
      window.g_sessionID.length > 0
    ) {
      return window.g_sessionID;
    }

    // Fallback: Steam-Session-Cookie verwenden.
    const match = document.cookie.match(
      /(?:^|;\s*)sessionid=([^;]+)/
    );

    return match ? decodeURIComponent(match[1]) : null;
  }

  function getItemData(item) {
    const link = item.querySelector(
      'a[data-publishedfileid][data-appid]'
    );

    const controls = item.querySelector(
      '.blotter_control_container > div'
    );

    if (!link || !controls) {
      return null;
    }

    return {
      fileId: link.dataset.publishedfileid,
      appId: link.dataset.appid,
      controls
    };
  }

  function getInitialSubscriptionState(item, fileId) {
    const nativeButtons = item.querySelectorAll(
      `[id="SubscribeItemBtn${fileId}"]`
    );

    if (!nativeButtons.length) {
      return null;
    }

    let subscribed = false;

    nativeButtons.forEach((button) => {
      if (
        button.classList.contains('subscribed') ||
        button.classList.contains('is_subscribed') ||
        button.querySelector(
          '.subscribeOption.subscribed.selected'
        )
      ) {
        subscribed = true;
      }
    });

    return subscribed;
  }

  function render(state) {
    state.button.className =
      `${BUTTON_CLASS} ${state.subscribed ? 'subscribed' : ''}`;

    if (state.busy) {
      state.button.textContent = 'Working...';
    } else if (state.subscribed) {
      state.button.textContent = 'Unsubscribe';
    } else {
      state.button.textContent = 'Subscribe';
    }

    state.button.title = state.subscribed
      ? 'Workshop-Item abbestellen'
    : 'Workshop-Item abonnieren';
  }

  async function changeSubscription(state) {
    const sessionId = getSessionId();

    if (!sessionId) {
      throw new Error(
        'Keine Steam-Session-ID gefunden. Lade Steam neu und stelle sicher, dass du eingeloggt bist.'
      );
    }

    const action = state.subscribed
    ? 'unsubscribe'
    : 'subscribe';

    const body = new URLSearchParams();

    body.set('id', state.fileId);
    body.set('appid', state.appId);
    body.set('sessionid', sessionId);

    const response = await fetch(
      `/sharedfiles/${action}`,
      {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type':
          'application/x-www-form-urlencoded; charset=UTF-8',
          'X-Requested-With': 'XMLHttpRequest'
        },
        body
      }
    );

    const responseText = await response.text();

    if (!response.ok) {
      throw new Error(
        `Steam antwortete mit HTTP ${response.status}.`
      );
    }

    // Steam liefert normalerweise JSON wie {"success":1}.
    try {
      const result = JSON.parse(responseText);

      if (
        result.success === false ||
        String(result.success) === '0'
      ) {
        throw new Error(
          'Steam hat die Änderung abgelehnt.'
        );
      }
    } catch (error) {
      // Nicht-JSON-Antworten bei HTTP 200 werden akzeptiert,
      // da Steam je nach Seite unterschiedlich antwortet.
      if (
        error instanceof SyntaxError
      ) {
        return;
      }

      throw error;
    }
  }

  function addButton(item) {
    if (item.hasAttribute(MARK)) {
      return;
    }

    const data = getItemData(item);

    if (!data) {
      return;
    }

    const initialState = getInitialSubscriptionState(
      item,
      data.fileId
    );

    const button = document.createElement('span');

    const state = {
      item,
      fileId: data.fileId,
      appId: data.appId,
      button,
      subscribed: initialState === true,
      busy: false
    };

    button.setAttribute('role', 'button');
    button.setAttribute('tabindex', '0');

    button.addEventListener('click', async (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (state.busy) {
        return;
      }

      state.busy = true;
      render(state);

      try {
        await changeSubscription(state);

        // Erst nach erfolgreicher Steam-Antwort umschalten.
        state.subscribed = !state.subscribed;
      } catch (error) {
        console.error(
          '[Freebuff Steam Subscribe]',
          error
        );

        alert(
          `Steam konnte das Abonnement nicht ändern:\n\n${error.message}`
        );
      } finally {
        state.busy = false;
        render(state);
      }
    });

    button.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        button.click();
      }
    });

    item.setAttribute(MARK, 'true');
    data.controls.appendChild(button);
    states.set(item, state);

    render(state);
  }

  function scanItems() {
    document
      .querySelectorAll(ITEM_SELECTOR)
      .forEach(addButton);
  }

  function addStyles() {
    if (document.getElementById('freebuff-subscribe-style')) {
      return;
    }

    const style = document.createElement('style');
    style.id = 'freebuff-subscribe-style';

    style.textContent = `
            .${BUTTON_CLASS} {
                display: inline-block;
                margin-left: 8px;
                padding: 4px 10px;
                min-width: 90px;
                box-sizing: border-box;
                color: #d6d7d8;
                background: #3b668e;
                border: 1px solid #1a2736;
                border-radius: 2px;
                font-size: 12px;
                line-height: 18px;
                text-align: center;
                vertical-align: middle;
                cursor: pointer;
                user-select: none;
            }

            .${BUTTON_CLASS}:hover {
                color: #fff;
                background: #67a5d4;
            }

            .${BUTTON_CLASS}.subscribed {
                color: #d7e9f8;
                background: #28547a;
            }

            .${BUTTON_CLASS}.subscribed:hover {
                color: #fff;
                background: #713f3f;
            }
        `;

    document.head.appendChild(style);
  }

  addStyles();
  scanItems();

  // Prüft gelegentlich nach neu geladenen Activity-Items.
  // Kein MutationObserver, damit keine DOM-Endlosschleife entsteht.
  window.setInterval(scanItems, 1500);
})();