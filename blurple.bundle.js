/* Blurple bundle: styles, page markup and app code in one file. Built by build.sh. */
(function () {
  var css = "  * { margin: 0; padding: 0; box-sizing: border-box; }\n  body {\n    font-family: \"gg sans\", \"Noto Sans\", \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    background: linear-gradient(135deg, #16171a 0%, #0e0f11 100%);\n    color: #dbdee1;\n    height: 100vh;\n    display: flex;\n    overflow: hidden;\n  }\n\n  svg.icon-svg { width: 20px; height: 20px; fill: currentColor; flex-shrink: 0; }\n  svg.icon-svg-sm { width: 16px; height: 16px; fill: currentColor; flex-shrink: 0; }\n  svg.icon-svg-lg { width: 24px; height: 24px; fill: currentColor; flex-shrink: 0; }\n\n  /* SERVERS BAR */\n  .servers {\n    width: 72px;\n    background: #0b0c0e;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    padding: 12px 0;\n    gap: 8px;\n    flex-shrink: 0;\n    box-shadow: inset -2px 0 6px rgba(0,0,0,0.3);\n  }\n  .server-btn-wrap {\n    position: relative;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    width: 100%;\n  }\n  .server-btn {\n    width: 48px;\n    height: 48px;\n    border-radius: 50%;\n    background: #1c1d21;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    cursor: pointer;\n    transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);\n    position: relative;\n    color: #dbdee1;\n    overflow: hidden;\n  }\n  .server-btn img { width: 100%; height: 100%; object-fit: cover; }\n  .server-btn:hover, .server-btn.active { border-radius: 16px; background: #5865f2; color: white; box-shadow: 0 4px 14px rgba(88,101,242,0.5); }\n  .server-btn-wrap.active::before {\n    content: \"\";\n    position: absolute;\n    left: 0;\n    width: 4px;\n    height: 40px;\n    background: white;\n    border-radius: 0 4px 4px 0;\n    animation: fadeInSlide 0.2s ease;\n  }\n  .server-btn-wrap.has-unread:not(.active)::before {\n    content: \"\";\n    position: absolute;\n    left: 0;\n    width: 4px;\n    height: 8px;\n    background: white;\n    border-radius: 0 4px 4px 0;\n  }\n  .server-badge {\n    position: absolute;\n    bottom: -2px;\n    right: 10px;\n    background: #ffffff;\n    color: #111214;\n    font-size: 11px;\n    font-weight: 800;\n    min-width: 18px;\n    height: 18px;\n    padding: 0 5px;\n    border-radius: 9px;\n    border: 3px solid #111214;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    pointer-events: none;\n    animation: popIn 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);\n  }\n  .new-tag-pill {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    background: #5865f2;\n    color: #ffffff;\n    font-size: 9px;\n    font-weight: 800;\n    text-transform: uppercase;\n    letter-spacing: 0.04em;\n    padding: 2px 5px;\n    border-radius: 4px;\n    line-height: 1;\n    flex-shrink: 0;\n  }\n  .server-new-pill {\n    position: absolute;\n    top: -4px;\n    right: 6px;\n    background: #23a559;\n    color: #ffffff;\n    font-size: 9px;\n    font-weight: 800;\n    text-transform: uppercase;\n    letter-spacing: 0.04em;\n    padding: 2px 5px;\n    border-radius: 5px;\n    border: 2px solid #111214;\n    line-height: 1;\n    pointer-events: none;\n    z-index: 2;\n  }\n  .server-btn.add-server { background: #1c1d21; color: #7289da; }\n  .server-btn.add-server:hover { background: #5865f2; color: white; box-shadow: 0 4px 14px rgba(88,101,242,0.45); }\n  .server-separator { width: 32px; height: 2px; background: #1d1f24; border-radius: 1px; margin: 4px 0; }\n\n  @keyframes popIn {\n    0% { transform: scale(0); opacity: 0; }\n    100% { transform: scale(1); opacity: 1; }\n  }\n  @keyframes fadeInSlide {\n    0% { transform: scaleY(0.2); opacity: 0; }\n    100% { transform: scaleY(1); opacity: 1; }\n  }\n\n  /* BLURPLE SPHERE LOGO */\n  .blurple-sphere {\n    width: 32px;\n    height: 32px;\n    border-radius: 50%;\n    background: radial-gradient(circle at 30% 30%, #7289da 0%, #5865f2 50%, #4752c4 85%, #202225 100%);\n    box-shadow: inset -3px -3px 8px rgba(0,0,0,0.4), 0 0 12px rgba(88,101,242,0.6);\n  }\n\n  /* SIDEBAR */\n  .sidebar {\n    width: 240px;\n    background: linear-gradient(180deg, #17181c 0%, #111215 100%);\n    display: flex;\n    flex-direction: column;\n    flex-shrink: 0;\n    border-right: 1px solid rgba(0,0,0,0.2);\n  }\n  .sidebar-header {\n    height: 48px;\n    padding: 0 16px;\n    display: flex;\n    align-items: center;\n    font-weight: 700;\n    font-size: 15px;\n    color: #ffffff;\n    box-shadow: 0 1px 0 rgba(0,0,0,0.2);\n    cursor: pointer;\n    background: rgba(0,0,0,0.1);\n  }\n  .sidebar-section { padding: 8px; flex: 1; overflow-y: auto; }\n  .sidebar-category {\n    font-size: 12px;\n    font-weight: 700;\n    color: #949ba4;\n    text-transform: uppercase;\n    padding: 16px 8px 4px;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    letter-spacing: 0.05em;\n  }\n  .sidebar-category span { cursor: pointer; display: flex; align-items: center; transition: color 0.15s; }\n  .sidebar-category span:hover { color: white; }\n  .sidebar-item {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    padding: 8px;\n    border-radius: 6px;\n    cursor: pointer;\n    color: #949ba4;\n    font-size: 15px;\n    position: relative;\n    margin-bottom: 2px;\n    transition: background 0.15s ease, color 0.15s ease, transform 0.15s cubic-bezier(0.34, 1.56, 0.64, 1);\n  }\n  .sidebar-item:hover { background: #22242a; color: #e6e8ec; transform: translateX(3px); }\n  .sidebar-item.active { background: rgba(88, 101, 242, 0.22); color: #ffffff; font-weight: 600; box-shadow: inset 3px 0 0 #5865f2; }\n  .sidebar-item.unread { color: #ffffff; font-weight: 600; }\n  .sidebar-item.unread::before {\n    content: \"\";\n    position: absolute;\n    left: -8px;\n    width: 4px;\n    height: 8px;\n    background: #ffffff;\n    border-radius: 0 4px 4px 0;\n  }\n  .sidebar-item .icon { width: 20px; display: flex; align-items: center; justify-content: center; color: #80848e; transition: color 0.15s; }\n  .sidebar-item.active .icon, .sidebar-item:hover .icon, .sidebar-item.unread .icon { color: #dbdee1; }\n\n  /* UNREAD BADGE */\n  .unread-badge {\n    margin-left: auto;\n    background: #ffffff;\n    color: #111214;\n    font-size: 11px;\n    font-weight: 800;\n    min-width: 18px;\n    height: 18px;\n    padding: 0 5px;\n    border-radius: 999px;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    flex-shrink: 0;\n    box-shadow: 0 2px 5px rgba(0,0,0,0.4);\n  }\n\n  /* DM ITEMS */\n  .dm-avatar {\n    width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center;\n    font-weight: 600; font-size: 14px; color: white; position: relative; flex-shrink: 0; overflow: hidden;\n  }\n  .dm-avatar img { width: 100%; height: 100%; object-fit: cover; }\n  .dm-info { flex: 1; min-width: 0; }\n  .dm-name { font-size: 14px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #dbdee1; }\n  .sidebar-item.unread .dm-name { font-weight: 700; color: #ffffff; }\n  .dm-sub { font-size: 11px; color: #949ba4; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n\n  /* VOICE CONNECTED PANEL */\n  .voice-connected-bar {\n    background: #111214; padding: 10px 12px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #222327;\n    animation: fadeInSlide 0.2s ease;\n  }\n  .voice-status-info { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; color: #23a559; }\n  .voice-controls { display: flex; gap: 4px; }\n  .voice-control-btn { background: #2b2d31; border: none; color: #b5bac1; width: 32px; height: 32px; border-radius: 4px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.15s; }\n  .voice-control-btn:hover { background: #35373c; color: white; transform: scale(1.05); }\n  .voice-control-btn.disconnect { color: #f23f43; }\n  .voice-control-btn.disconnect:hover { background: #f23f43; color: white; }\n\n  /* USER PANEL */\n  .user-panel {\n    height: 52px; background: #0d0e10; border-top: 1px solid rgba(88,101,242,0.14); display: flex; align-items: center; padding: 0 8px; gap: 8px; transition: background 0.15s;\n  }\n  .user-panel:hover { background: #1b1c21; cursor: pointer; }\n  .user-avatar {\n    width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center;\n    font-weight: 600; font-size: 14px; color: white; overflow: hidden; position: relative;\n  }\n  .user-avatar img { width: 100%; height: 100%; object-fit: cover; }\n  .user-info { flex: 1; min-width: 0; }\n  .user-name { font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #ffffff; }\n  .user-status { font-size: 12px; color: #949ba4; }\n  .user-settings-icon { color: #b5bac1; padding: 6px; border-radius: 4px; display: flex; align-items: center; justify-content: center; transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1); }\n  .user-settings-icon:hover { color: white; background: #35373c; transform: rotate(90deg); }\n\n  /* MAIN CHAT */\n  .main { flex: 1; display: flex; flex-direction: column; min-width: 0; position: relative; background: #18191d; }\n  .chat-header {\n    height: 48px; padding: 0 16px; display: flex; align-items: center; gap: 8px;\n    box-shadow: 0 1px 0 rgba(88,101,242,0.14); font-weight: 700; font-size: 16px; color: #ffffff; background: #15161a; z-index: 5;\n  }\n  .chat-header .hash { color: #80848e; display: flex; align-items: center; }\n\n  .messages { flex: 1; overflow-y: auto; padding: 16px 0; overflow-anchor: none; }\n  .message { display: flex; padding: 8px 16px; margin-top: 4px; position: relative; transition: background 0.15s; }\n  .message:hover { background: rgba(0,0,0,0.15); }\n  .message:hover .message-actions { display: flex; }\n  \n  .message .avatar {\n    width: 40px; height: 40px; border-radius: 50%; margin-right: 16px; flex-shrink: 0;\n    display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 600; color: white; overflow: hidden;\n    cursor: pointer; transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);\n  }\n  .message .avatar:hover { transform: scale(1.08); }\n  .message .avatar img { width: 100%; height: 100%; object-fit: cover; }\n  .message-body { flex: 1; min-width: 0; border-radius: 6px; padding: 2px 4px; transition: background 0.2s; }\n  .message-header { display: flex; align-items: baseline; gap: 8px; margin-bottom: 2px; }\n  .username { font-weight: 600; cursor: pointer; transition: opacity 0.15s; }\n  .username:hover { text-decoration: underline; opacity: 0.9; }\n  .timestamp { font-size: 12px; color: #949ba4; white-space: nowrap; }\n  .message-text { font-size: 15px; line-height: 1.375; word-wrap: break-word; white-space: pre-wrap; color: #dbdee1; }\n  .code-block { margin: 6px 0; background: #111214; border: 1px solid #2b2d31; border-radius: 8px; overflow: hidden; max-width: 100%; }\n  .code-block-head { display: flex; justify-content: space-between; align-items: center; padding: 5px 10px; background: #1e1f22; font-size: 11px; color: #949ba4; text-transform: uppercase; letter-spacing: 0.04em; }\n  .code-copy-btn { background: #383a40; color: #dbdee1; border: none; border-radius: 4px; padding: 2px 8px; font-size: 11px; font-weight: 700; cursor: pointer; }\n  .code-copy-btn:hover { background: #5865f2; color: #ffffff; }\n  .code-block pre { margin: 0; padding: 10px 12px; overflow-x: auto; white-space: pre; font-family: Consolas, \"Courier New\", monospace; font-size: 13px; line-height: 1.45; color: #dbdee1; }\n  .code-block code { font-family: inherit; }\n  .message-image { margin-top: 8px; max-width: 400px; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.4); }\n  .message-image img { max-width: 100%; max-height: 350px; display: block; border-radius: 8px; object-fit: contain; transition: transform 0.2s; }\n  .message-image img:hover { transform: scale(1.02); }\n\n  /* GIF / TENOR EMOJI REACT PILLS */\n  .reactions-container { display: flex; gap: 6px; margin-top: 6px; flex-wrap: wrap; }\n  .reaction-pill {\n    background: #2b2d31; border: 1px solid transparent; border-radius: 8px; padding: 3px 8px;\n    font-size: 13px; display: inline-flex; align-items: center; gap: 6px; cursor: pointer; color: #b5bac1;\n    transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);\n  }\n  .reaction-pill:hover { background: #35373c; border-color: #5865f2; color: #ffffff; transform: translateY(-2px); box-shadow: 0 3px 8px rgba(0,0,0,0.3); }\n  .reaction-pill.reacted { background: rgba(88,101,242,0.15); border-color: #5865f2; color: #5865f2; font-weight: 600; }\n  .reaction-pill img { width: 20px; height: 20px; object-fit: contain; vertical-align: middle; }\n\n  /* TENOR GIF EMOJI PICKER POPUP */\n  .emoji-picker {\n    position: absolute; background: #1e1f22; border: 1px solid #2b2d31; border-radius: 12px; padding: 12px;\n    display: none; grid-template-columns: repeat(5, 1fr); gap: 8px; z-index: 50; box-shadow: 0 16px 40px rgba(0,0,0,0.7);\n    animation: popupSmooth 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);\n  }\n  .emoji-picker.show { display: grid; }\n  .emoji-option { width: 38px; height: 38px; padding: 4px; text-align: center; border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; background: #2b2d31; transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1); }\n  .emoji-option:hover { background: #5865f2; transform: scale(1.12); box-shadow: 0 4px 12px rgba(88,101,242,0.5); }\n  .emoji-option img { width: 100%; height: 100%; object-fit: contain; }\n\n  @keyframes popupSmooth {\n    0% { transform: scale(0.85) translateY(10px); opacity: 0; }\n    100% { transform: scale(1) translateY(0); opacity: 1; }\n  }\n\n  /* SLEEK DISCORD-STYLE MESSAGE HOVER ACTIONS PILL */\n  .message-actions {\n    position: absolute;\n    top: -16px;\n    right: 20px;\n    background: #18191c;\n    border: 1px solid rgba(255, 255, 255, 0.08);\n    border-radius: 10px;\n    display: none;\n    align-items: center;\n    gap: 2px;\n    padding: 3px 5px;\n    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.55);\n    z-index: 15;\n    animation: popupSmooth 0.16s cubic-bezier(0.34, 1.56, 0.64, 1);\n  }\n  .action-btn {\n    background: transparent;\n    border: none;\n    color: #b5bac1;\n    width: 28px;\n    height: 28px;\n    border-radius: 6px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    cursor: pointer;\n    transition: background 0.14s ease, color 0.14s ease, transform 0.14s ease;\n  }\n  .action-btn:hover {\n    background: #2b2d31;\n    color: #ffffff;\n    transform: translateY(-1px);\n  }\n  .action-btn.danger:hover {\n    background: #ed4245;\n    color: #ffffff;\n  }\n  .action-divider {\n    width: 1px;\n    height: 16px;\n    background: rgba(255, 255, 255, 0.08);\n    margin: 0 2px;\n  }\n\n  /* DISCORD-STYLE REPLY BAR & QUOTED HEADER */\n  .reply-composer-bar {\n    display: none;\n    align-items: center;\n    justify-content: space-between;\n    background: #1b1c21;\n    border: 1px solid rgba(88, 101, 242, 0.25);\n    border-bottom: none;\n    border-radius: 8px 8px 0 0;\n    padding: 7px 12px;\n    font-size: 12px;\n    color: #b5bac1;\n    gap: 8px;\n  }\n  .reply-composer-bar.show {\n    display: flex;\n  }\n  .reply-composer-bar + .input-box {\n    border-top-left-radius: 0;\n    border-top-right-radius: 0;\n  }\n  .reply-composer-info {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    min-width: 0;\n    flex: 1;\n  }\n  .reply-composer-snippet {\n    color: #949ba4;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .reply-cancel-btn {\n    background: transparent;\n    border: none;\n    color: #949ba4;\n    width: 22px;\n    height: 22px;\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    cursor: pointer;\n    font-size: 15px;\n    font-weight: 700;\n    flex-shrink: 0;\n    transition: background 0.15s, color 0.15s;\n  }\n  .reply-cancel-btn:hover {\n    background: #2b2d31;\n    color: #ffffff;\n  }\n  .message.has-reply {\n    margin-top: 10px;\n  }\n  .message-reply-ref {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    font-size: 12px;\n    color: #949ba4;\n    margin-bottom: 4px;\n    padding-left: 18px;\n    position: relative;\n    cursor: pointer;\n    user-select: none;\n  }\n  .message-reply-ref::before {\n    content: \"\";\n    position: absolute;\n    left: 2px;\n    top: 50%;\n    width: 12px;\n    height: 10px;\n    border-left: 2px solid #4e5058;\n    border-top: 2px solid #4e5058;\n    border-top-left-radius: 5px;\n  }\n  .message-reply-ref:hover {\n    color: #dbdee1;\n  }\n  .message-reply-ref:hover::before {\n    border-color: #b5bac1;\n  }\n  .reply-ref-user {\n    font-weight: 600;\n  }\n  .reply-ref-text {\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    max-width: 480px;\n    opacity: 0.9;\n  }\n  .message.reply-target-flash {\n    background: rgba(88, 101, 242, 0.22) !important;\n    transition: background 0.3s ease;\n  }\n\n  /* TYPING INDICATOR */\n  .typing-indicator {\n    position: absolute; bottom: 72px; left: 20px; font-size: 12px; color: #b5bac1; display: none; align-items: center; gap: 6px;\n    background: #2b2d31; padding: 6px 12px; border-radius: 6px; pointer-events: none; box-shadow: 0 4px 12px rgba(0,0,0,0.4);\n    animation: fadeInSlide 0.2s ease;\n  }\n  .typing-dots { display: inline-flex; align-items: center; gap: 3px; }\n  .typing-dots span {\n    width: 5px; height: 5px; background: #b5bac1; border-radius: 50%;\n    animation: bounce 1.4s infinite ease-in-out both;\n  }\n  .typing-dots span:nth-child(2) { animation-delay: .2s; }\n  .typing-dots span:nth-child(3) { animation-delay: .4s; }\n  @keyframes bounce { 0%, 80%, 100% { transform: scale(0); } 40% { transform: scale(1.0); } }\n\n  /* FRIENDS & ADD USER VIEW */\n  .friends-view { padding: 24px; max-width: 700px; animation: fadeInSlide 0.2s ease; }\n  .friends-header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }\n  .btn-primary {\n    background: #5865f2; color: white; border: none; border-radius: 4px; padding: 8px 16px;\n    font-size: 13px; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;\n    transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);\n  }\n  .btn-primary:hover { background: #4752c4; transform: translateY(-1px); box-shadow: 0 4px 14px rgba(88,101,242,0.5); }\n  .btn-primary:active { transform: translateY(0); }\n  .friends-title { font-size: 12px; font-weight: 700; color: #949ba4; text-transform: uppercase; margin-bottom: 12px; letter-spacing: 0.05em; }\n  .friend-row {\n    display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; border-radius: 8px; border-bottom: 1px solid rgba(255,255,255,0.05);\n    transition: background 0.15s;\n  }\n  .friend-row:hover { background: rgba(255,255,255,0.05); }\n  .friend-left { display: flex; align-items: center; gap: 12px; cursor: pointer; flex: 1; }\n  .friend-msg-btn {\n    width: 36px; height: 36px; border-radius: 50%; background: #2b2d31; border: none; color: #b5bac1; cursor: pointer;\n    display: flex; align-items: center; justify-content: center; transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);\n  }\n  .friend-row:hover .friend-msg-btn { background: #1e1f22; color: white; transform: scale(1.08); }\n\n  /* INPUT AREA */\n  .input-area { padding: 0 16px 24px; position: relative; }\n  .input-box {\n    background: #202227; border-radius: 8px; display: flex; align-items: center; min-height: 44px; padding: 0 12px 0 8px; gap: 8px;\n    transition: box-shadow 0.2s, background 0.2s;\n    box-shadow: 0 4px 12px rgba(0,0,0,0.45);\n    border: 1px solid rgba(88,101,242,0.18);\n  }\n  .input-box:focus-within { box-shadow: 0 0 0 2px rgba(88,101,242,0.55), 0 6px 18px rgba(0,0,0,0.55); background: #25272e; border-color: #5865f2; }\n  .plus-btn {\n    width: 28px; height: 28px; border-radius: 50%; background: #5865f2; border: none; color: #ffffff; cursor: pointer;\n    display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);\n  }\n  .plus-btn:hover { background: #7289da; transform: scale(1.12); box-shadow: 0 0 12px rgba(88,101,242,0.6); }\n  .input-box input { flex: 1; background: transparent; border: none; outline: none; color: #ffffff; font-size: 15px; padding: 11px 0; font-family: inherit; }\n  .input-box input::placeholder { color: #949ba4; }\n\n  .plus-menu {\n    position: absolute; bottom: 70px; left: 20px; background: #111214; border-radius: 10px; padding: 6px; min-width: 200px;\n    box-shadow: 0 16px 40px rgba(0,0,0,0.7); display: none; z-index: 50; border: 1px solid #222327;\n    animation: popupSmooth 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);\n  }\n  .plus-menu.show { display: block; }\n  .menu-item { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 6px; color: #dbdee1; font-size: 14px; cursor: pointer; transition: background 0.15s, color 0.15s; }\n  .menu-item:hover { background: #5865f2; color: white; }\n\n  /* MEMBERS PANEL */\n  .members { width: 240px; background: linear-gradient(180deg, #17181c 0%, #111215 100%); display: flex; flex-direction: column; flex-shrink: 0; border-left: 1px solid rgba(88,101,242,0.12); }\n  .members-header { height: 48px; padding: 0 16px; display: flex; align-items: center; font-size: 12px; font-weight: 700; color: #949ba4; text-transform: uppercase; box-shadow: 0 1px 0 rgba(0,0,0,0.2); letter-spacing: 0.05em; }\n  .members-list { flex: 1; overflow-y: auto; padding: 8px; position: relative; scroll-behavior: smooth; }\n  .member-category { font-size: 12px; font-weight: 700; color: #949ba4; text-transform: uppercase; padding: 16px 8px 4px; letter-spacing: 0.05em; }\n  .member { display: flex; align-items: center; gap: 10px; padding: 6px 8px; border-radius: 6px; cursor: pointer; position: relative; transition: background 0.15s, transform 0.15s cubic-bezier(0.34, 1.56, 0.64, 1); }\n  .member:hover { background: #22242b; transform: translateX(3px); }\n  \n  .member.custom-styled-card {\n    background-size: cover;\n    background-position: center;\n    border-radius: 8px;\n    margin-bottom: 4px;\n    position: relative;\n    overflow: hidden;\n  }\n  .member.custom-styled-card::before {\n    content: \"\";\n    position: absolute;\n    inset: 0;\n    background: linear-gradient(90deg, rgba(30,31,34,0.88) 0%, rgba(43,45,49,0.75) 100%);\n    z-index: 1;\n  }\n  .member.custom-styled-card > * { position: relative; z-index: 2; }\n\n  .member-avatar {\n    width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center;\n    font-weight: 600; font-size: 14px; color: white; position: relative; flex-shrink: 0; overflow: hidden;\n  }\n  .member-avatar img { width: 100%; height: 100%; object-fit: cover; }\n  .member-status { position: absolute; bottom: -2px; right: -2px; width: 10px; height: 10px; border-radius: 50%; border: 2px solid #2b2d31; }\n  .status-online { background: #23a559; }\n  .status-idle { background: #f0b232; }\n  .status-dnd { background: #f23f43; }\n  .status-offline { background: #80848e; }\n  .member-info { flex: 1; min-width: 0; }\n  .member-name { font-size: 14px; font-weight: 500; display: flex; align-items: center; gap: 6px; color: #dbdee1; }\n  .owner-badge { background: #f1c40f; color: #111214; font-size: 10px; font-weight: 800; padding: 1px 4px; border-radius: 3px; text-transform: uppercase; }\n  .admin-badge { background: #5865f2; color: white; font-size: 10px; font-weight: 700; padding: 1px 4px; border-radius: 3px; text-transform: uppercase; }\n  .custom-badge { background: linear-gradient(135deg, #a855f7, #ec4899); color: white; font-size: 10px; font-weight: 700; padding: 1px 6px; border-radius: 4px; text-transform: uppercase; display: inline-flex; align-items: center; gap: 3px; box-shadow: 0 2px 4px rgba(0,0,0,0.3); }\n  .member-activity { font-size: 12px; color: #949ba4; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n\n  .profile-banner { width: 100%; height: 90px; object-fit: cover; display: block; margin-bottom: 8px; border-radius: 6px; }\n\n  .member-avatar.speaking::before {\n    content: \"\";\n    position: absolute; inset: -3px; border-radius: 50%; border: 2px solid #23a559; animation: speakPulse 1.2s infinite;\n  }\n  @keyframes speakPulse { 0% { transform: scale(1); opacity: 1; } 100% { transform: scale(1.15); opacity: 0; } }\n\n  /* PROFILE HOVER CARD */\n  .profile-hover-card {\n    position: absolute; width: 300px; background: #111214; border-radius: 12px; box-shadow: 0 20px 50px rgba(0,0,0,0.8);\n    z-index: 3000; overflow: hidden; display: none; border: 1px solid #222327;\n    animation: popupSmooth 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);\n  }\n  .card-banner { width: 100%; height: 100px; object-fit: cover; background: #5865f2; }\n  .card-header-section { padding: 0 16px 16px; position: relative; background: #2b2d31; border-radius: 8px; margin: 0 12px 12px; }\n  .card-avatar-wrapper {\n    width: 80px; height: 80px; border-radius: 50%; background: #313338; border: 6px solid #2b2d31;\n    position: absolute; top: -40px; left: 16px; overflow: hidden; display: flex; align-items: center; justify-content: center;\n    font-size: 28px; font-weight: 700; color: white; box-shadow: 0 6px 16px rgba(0,0,0,0.4);\n  }\n  .card-avatar-wrapper img { width: 100%; height: 100%; object-fit: cover; }\n  .card-body { padding-top: 48px; }\n  .card-username { font-size: 18px; font-weight: 700; color: white; margin-bottom: 4px; display: flex; align-items: center; gap: 8px; }\n  .card-role { font-size: 12px; color: #949ba4; margin-bottom: 12px; }\n  .card-actions { display: flex; gap: 8px; }\n  .card-btn {\n    flex: 1; background: #5865f2; color: white; border: none; border-radius: 4px; padding: 8px; font-size: 13px; font-weight: 600;\n    cursor: pointer; text-align: center; transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);\n  }\n  .card-btn:hover { background: #4752c4; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(88,101,242,0.4); }\n  .card-btn.secondary { background: #4e5058; }\n  .card-btn.secondary:hover { background: #6d6f78; }\n\n\n\n  /* GN-MATH GAMING SERVER INTEGRATION (CLEAN WHIFFY STYLE) */\n  .gn-view {\n    padding: 20px 24px 40px;\n    max-width: 1120px;\n    width: 100%;\n    margin: 0 auto;\n    animation: fadeInSlide 0.2s ease;\n  }\n  .gn-header-minimal {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 12px;\n    padding-bottom: 14px;\n    margin-bottom: 16px;\n    border-bottom: 1px solid rgba(255, 255, 255, 0.06);\n  }\n  .gn-header-minimal h2 {\n    font-size: 16px;\n    font-weight: 700;\n    color: #ffffff;\n    letter-spacing: -0.01em;\n  }\n  .gn-header-minimal span {\n    font-size: 12px;\n    color: #949ba4;\n  }\n  .gn-toolbar {\n    display: flex;\n    gap: 8px;\n    align-items: center;\n    margin-bottom: 16px;\n  }\n  .gn-search {\n    flex: 1;\n    background: #1e1f22;\n    border: 1px solid transparent;\n    border-radius: 6px;\n    padding: 8px 12px;\n    color: #dbdee1;\n    font-size: 14px;\n    outline: none;\n    transition: border-color 0.15s;\n  }\n  .gn-search:focus {\n    border-color: #5865f2;\n  }\n  .gn-select {\n    background: #1e1f22;\n    border: 1px solid transparent;\n    border-radius: 6px;\n    padding: 8px 10px;\n    color: #b5bac1;\n    font-size: 13px;\n    outline: none;\n    cursor: pointer;\n  }\n  .gn-select:hover {\n    color: #ffffff;\n  }\n  .gn-grid {\n    display: grid;\n    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));\n    gap: 10px;\n  }\n  .gn-card {\n    background: #1b1c21;\n    border: 1px solid rgba(255, 255, 255, 0.04);\n    border-radius: 8px;\n    overflow: hidden;\n    cursor: pointer;\n    display: flex;\n    flex-direction: column;\n    transition: background 0.15s ease, transform 0.15s ease;\n  }\n  .gn-card:hover {\n    background: #242630; border-color: rgba(88,101,242,0.45);\n    transform: translateY(-2px);\n  }\n  .gn-card img {\n    width: 100%;\n    aspect-ratio: 1;\n    object-fit: cover;\n    background: #1e1f22;\n    display: block;\n  }\n  .gn-card-title {\n    padding: 8px 10px;\n    font-size: 13px;\n    font-weight: 600;\n    color: #dbdee1;\n    text-align: center;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .gn-card:hover .gn-card-title {\n    color: #ffffff;\n  }\n  .gn-card-media {\n    position: relative;\n    width: 100%;\n    aspect-ratio: 1;\n    background: #1e1f22;\n    overflow: hidden;\n  }\n  .gn-card-media img {\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n    display: block;\n  }\n  .gn-card-badge {\n    position: absolute;\n    top: 8px;\n    left: 8px;\n    background: linear-gradient(135deg, #5865f2, #eb459e);\n    color: #ffffff;\n    font-size: 10px;\n    font-weight: 800;\n    letter-spacing: 0.04em;\n    text-transform: uppercase;\n    padding: 3px 7px;\n    border-radius: 999px;\n    box-shadow: 0 4px 12px rgba(0,0,0,0.45);\n    z-index: 2;\n  }\n  .gn-card-badge.multiplayer {\n    background: linear-gradient(135deg, #23a559, #00b0f4);\n  }\n  .gn-player-stage {\n    background: #1e1f22;\n    border: 1px solid rgba(255, 255, 255, 0.07);\n    border-radius: 8px;\n    overflow: hidden;\n    margin-bottom: 18px;\n  }\n  .gn-player-bar {\n    background: #2b2d31;\n    padding: 8px 14px;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 10px;\n    border-bottom: 1px solid rgba(255, 255, 255, 0.06);\n  }\n  .gn-player-title {\n    font-size: 14px;\n    font-weight: 600;\n    color: #ffffff;\n    display: flex;\n    align-items: center;\n    gap: 8px;\n  }\n  .gn-player-actions {\n    display: flex;\n    gap: 6px;\n  }\n  .gn-player-btn {\n    background: #383a40;\n    color: #dbdee1;\n    border: none;\n    border-radius: 5px;\n    padding: 5px 10px;\n    font-size: 12px;\n    font-weight: 600;\n    cursor: pointer;\n    transition: background 0.15s, color 0.15s;\n  }\n  .gn-player-btn:hover {\n    background: #5865f2;\n    color: #ffffff;\n  }\n  .gn-player-btn.close:hover {\n    background: #ed4245;\n  }\n  .gn-iframe {\n    width: 100%;\n    height: 540px;\n    border: none;\n    display: block;\n    background: #111214;\n  }\n\n\n  /* DISCORD-STYLE RICH PRESENCE STYLES */\n  .rp-sidebar-card {\n    background: #18191c;\n    border: 1px solid rgba(255, 255, 255, 0.05);\n    border-radius: 8px;\n    padding: 10px;\n    margin: 0 8px 8px;\n  }\n  .rp-sidebar-title {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    font-size: 11px;\n    font-weight: 700;\n    text-transform: uppercase;\n    color: #b5bac1;\n    letter-spacing: 0.03em;\n    margin-bottom: 8px;\n  }\n  .rp-dot {\n    width: 8px;\n    height: 8px;\n    border-radius: 50%;\n    background: #23a559;\n    flex-shrink: 0;\n  }\n  .rp-dot.idle {\n    background: #f0b232;\n  }\n  .rp-activity-row {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n  }\n  .rp-thumb {\n    width: 44px;\n    height: 44px;\n    border-radius: 8px;\n    object-fit: cover;\n    background: #2b2d31;\n    flex-shrink: 0;\n  }\n  .rp-activity-line {\n    font-size: 13px;\n    font-weight: 700;\n    color: #f2f3f5;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .rp-activity-sub {\n    font-size: 12px;\n    color: #b5bac1;\n    margin-top: 2px;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .member-rp-box {\n    font-size: 12px;\n    color: #949ba4;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    margin-top: 1px;\n  }\n  .member-rp-box.playing {\n    color: #f2f3f5;\n    font-weight: 500;\n  }\n  .member-rp-box strong {\n    font-weight: 700;\n    color: #ffffff;\n  }\n  .card-rich-presence {\n    background: #18191c;\n    border-radius: 8px;\n    padding: 10px 12px;\n    margin-bottom: 12px;\n    border: 1px solid rgba(255, 255, 255, 0.05);\n  }\n  .card-rp-header {\n    font-size: 11px;\n    font-weight: 700;\n    text-transform: uppercase;\n    color: #b5bac1;\n    letter-spacing: 0.03em;\n    margin-bottom: 8px;\n  }\n  .card-rp-flex {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n  }\n  .card-rp-game {\n    font-size: 13px;\n    font-weight: 700;\n    color: #f2f3f5;\n  }\n  .card-rp-details {\n    font-size: 12px;\n    color: #b5bac1;\n    margin-top: 2px;\n  }\n\n  \n  /* DISCORD-STYLE IMAGE EDITOR / CROPPER MODAL */\n  .image-editor-box {\n    background: #1e1f22;\n    border-radius: 12px;\n    width: 440px;\n    max-width: 95vw;\n    overflow: hidden;\n    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.85);\n    border: 1px solid rgba(255, 255, 255, 0.08);\n    animation: popupSmooth 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);\n  }\n  .image-editor-header {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    padding: 16px 20px;\n    color: #ffffff;\n    font-size: 18px;\n    font-weight: 700;\n  }\n  .image-editor-close {\n    background: transparent;\n    border: none;\n    color: #b5bac1;\n    font-size: 22px;\n    cursor: pointer;\n    line-height: 1;\n    padding: 4px;\n    border-radius: 4px;\n    transition: color 0.15s, background 0.15s;\n  }\n  .image-editor-close:hover {\n    color: #ffffff;\n    background: rgba(255, 255, 255, 0.08);\n  }\n  .image-editor-stage {\n    background: #141517;\n    padding: 20px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    position: relative;\n    user-select: none;\n  }\n  .crop-viewport {\n    width: 280px;\n    height: 280px;\n    position: relative;\n    overflow: hidden;\n    background: #2b2d31;\n    cursor: grab;\n    touch-action: none;\n  }\n  .crop-viewport:active {\n    cursor: grabbing;\n  }\n  .crop-viewport img {\n    position: absolute;\n    left: 50%;\n    top: 50%;\n    transform-origin: center center;\n    user-select: none;\n    pointer-events: none;\n    max-width: none;\n    max-height: none;\n  }\n  .crop-circle-mask {\n    position: absolute;\n    inset: 0;\n    border-radius: 50%;\n    border: 3px solid #ffffff;\n    box-shadow: 0 0 0 9999px rgba(17, 18, 20, 0.62);\n    pointer-events: none;\n    z-index: 2;\n  }\n  .image-editor-controls {\n    background: #141517;\n    padding: 4px 24px 18px;\n    display: flex;\n    align-items: center;\n    gap: 12px;\n  }\n  .crop-zoom-slider {\n    flex: 1;\n    -webkit-appearance: none;\n    appearance: none;\n    height: 6px;\n    background: #3f4147;\n    border-radius: 999px;\n    outline: none;\n    cursor: pointer;\n  }\n  .crop-zoom-slider::-webkit-slider-thumb {\n    -webkit-appearance: none;\n    appearance: none;\n    width: 18px;\n    height: 18px;\n    border-radius: 50%;\n    background: #ffffff;\n    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);\n    cursor: pointer;\n    transition: transform 0.12s;\n  }\n  .crop-zoom-slider::-webkit-slider-thumb:hover {\n    transform: scale(1.15);\n  }\n  .crop-rotate-btn {\n    background: transparent;\n    border: none;\n    color: #b5bac1;\n    width: 32px;\n    height: 32px;\n    border-radius: 6px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    cursor: pointer;\n    transition: color 0.15s, background 0.15s;\n  }\n  .crop-rotate-btn:hover {\n    color: #ffffff;\n    background: rgba(255, 255, 255, 0.08);\n  }\n  .image-editor-footer {\n    background: #1e1f22;\n    padding: 14px 20px;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    border-top: 1px solid rgba(255, 255, 255, 0.06);\n  }\n  .crop-reset-btn {\n    background: transparent;\n    border: none;\n    color: #f26522;\n    font-size: 14px;\n    font-weight: 600;\n    cursor: pointer;\n    padding: 6px 8px;\n    border-radius: 4px;\n  }\n  .crop-reset-btn:hover {\n    text-decoration: underline;\n  }\n  .crop-apply-btn {\n    background: #f26522;\n    color: #ffffff;\n    border: none;\n    border-radius: 6px;\n    padding: 9px 18px;\n    font-size: 14px;\n    font-weight: 600;\n    cursor: pointer;\n    transition: background 0.15s, transform 0.12s;\n  }\n  .crop-apply-btn:hover {\n    background: #d95516;\n  }\n\n  /* LIVE PROFILE PREVIEW CARD INSIDE EDIT PROFILE */\n  .profile-live-preview {\n    background: #111214;\n    border-radius: 12px;\n    overflow: hidden;\n    border: 1px solid rgba(255, 255, 255, 0.08);\n    margin-bottom: 18px;\n  }\n  .profile-preview-banner {\n    width: 100%;\n    height: 96px;\n    object-fit: cover;\n    display: block;\n    background: #5865f2;\n  }\n  .profile-preview-body {\n    padding: 0 16px 14px;\n    position: relative;\n  }\n  .profile-preview-avatar-btn {\n    width: 76px;\n    height: 76px;\n    border-radius: 50%;\n    border: 5px solid #111214;\n    background: #5865f2;\n    margin-top: -38px;\n    position: relative;\n    overflow: hidden;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 26px;\n    font-weight: 700;\n    color: #ffffff;\n    cursor: pointer;\n  }\n  .profile-preview-avatar-btn:hover::after {\n    content: \"EDIT\";\n    position: absolute;\n    inset: 0;\n    background: rgba(0, 0, 0, 0.58);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 11px;\n    font-weight: 800;\n    letter-spacing: 0.06em;\n    color: #ffffff;\n  }\n\n  /* MODALS & LOGIN */\n  .modal-overlay {\n    position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(6px);\n    display: flex; align-items: center; justify-content: center; z-index: 2000;\n    animation: fadeInSlide 0.2s ease;\n  }\n  .modal-overlay.hidden { display: none; }\n  .modal-box {\n    background: #18191e; border-radius: 14px; padding: 24px; width: 440px; max-width: 95vw; color: #dbdee1;\n    box-shadow: 0 24px 60px rgba(0,0,0,0.85); max-height: 90vh; overflow-y: auto; border: 1px solid rgba(88,101,242,0.28);\n    animation: popupSmooth 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);\n  }\n  .modal-box h2 { margin-bottom: 16px; font-size: 20px; color: white; font-weight: 700; }\n  .form-group { margin-bottom: 16px; }\n  .form-group label { display: block; font-size: 12px; font-weight: 700; color: #949ba4; text-transform: uppercase; margin-bottom: 8px; letter-spacing: 0.05em; }\n  .form-group input, .form-group select {\n    width: 100%; background: #101114; border: 1px solid rgba(88,101,242,0.18); border-radius: 6px; padding: 10px 12px;\n    color: white; font-size: 14px; outline: none; transition: border-color 0.15s, box-shadow 0.15s;\n  }\n  .form-group input:focus { border-color: #5865f2; box-shadow: 0 0 0 2px rgba(88,101,242,0.4); }\n  .modal-buttons { display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px; }\n  .btn-secondary { background: transparent; border: none; color: white; cursor: pointer; padding: 10px 16px; font-weight: 600; border-radius: 4px; transition: background 0.15s; }\n  .btn-secondary:hover { background: rgba(255,255,255,0.05); text-decoration: underline; }\n\n  .login-screen { position: fixed; inset: 0; background: radial-gradient(circle at 50% 25%, rgba(88,101,242,0.14) 0%, #111215 55%, #090a0c 100%); display: flex; align-items: center; justify-content: center; z-index: 1000; }\n  .login-screen.hidden { display: none; }\n  .boot-screen { position: fixed; inset: 0; background: radial-gradient(circle at 50% 25%, rgba(88,101,242,0.14) 0%, #111215 55%, #090a0c 100%); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; z-index: 9999; opacity: 1; transition: opacity 0.4s ease; }\n  .boot-screen.boot-hide { opacity: 0; pointer-events: none; }\n  .boot-spinner { width: 64px; height: 64px; border-radius: 50%; border: 5px solid rgba(88,101,242,0.22); border-top-color: #5865f2; animation: bootSpin 0.9s linear infinite; }\n  .boot-title { font-size: 22px; font-weight: 800; color: #ffffff; letter-spacing: 0.3px; }\n  .boot-sub { font-size: 13px; color: #949ba4; }\n  .boot-bar { width: 190px; height: 5px; border-radius: 999px; background: #1e1f22; overflow: hidden; }\n  .boot-bar-fill { width: 0%; height: 100%; border-radius: 999px; background: linear-gradient(90deg, #5865f2, #7c8cff); animation: bootFill 5s ease-out forwards; }\n  @keyframes bootSpin { to { transform: rotate(360deg); } }\n  @keyframes bootFill { 0% { width: 0%; } 60% { width: 70%; } 100% { width: 100%; } }\n  .login-box {\n    background: #16171b; border-radius: 14px; padding: 32px; width: 420px; max-width: 95vw; text-align: center;\n    box-shadow: 0 24px 60px rgba(0,0,0,0.85); border: 1px solid rgba(88,101,242,0.28);\n    animation: popupSmooth 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);\n  }\n  .login-logo {\n    width: 80px; height: 80px; border-radius: 50%; background: radial-gradient(circle at 30% 30%, #7289da 0%, #5865f2 50%, #4752c4 85%, #202225 100%);\n    box-shadow: inset -4px -4px 10px rgba(0,0,0,0.6), 0 0 25px rgba(88,101,242,0.6); margin: 0 auto 16px;\n    display: flex; align-items: center; justify-content: center; animation: pulseGlow 3s infinite alternate;\n  }\n  @keyframes pulseGlow {\n    0% { box-shadow: inset -4px -4px 10px rgba(0,0,0,0.6), 0 0 12px rgba(88,101,242,0.4); }\n    100% { box-shadow: inset -4px -4px 10px rgba(0,0,0,0.6), 0 0 28px rgba(88,101,242,0.8); }\n  }\n  .login-box h1 { font-size: 24px; margin-bottom: 8px; color: white; font-weight: 700; }\n  .login-box p { color: #949ba4; margin-bottom: 24px; font-size: 14px; }\n  .profile-list { display: flex; flex-direction: column; gap: 8px; margin-bottom: 20px; max-height: 340px; overflow-y: auto; }\n  .profile-option {\n    display: flex; align-items: center; gap: 12px; padding: 12px; background: #1e1f22; border-radius: 8px; cursor: pointer;\n    transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);\n    border: 1px solid transparent;\n  }\n  .profile-option:hover { background: #35373c; transform: translateY(-2px); border-color: rgba(88,101,242,0.4); box-shadow: 0 4px 12px rgba(0,0,0,0.4); }\n  .profile-option img, .profile-option .avatar-fallback { width: 40px; height: 40px; border-radius: 50%; object-fit: cover; }\n  .profile-option .avatar-fallback { display: flex; align-items: center; justify-content: center; font-weight: 600; color: white; }\n  .profile-option .name { font-weight: 600; flex: 1; text-align: left; color: white; }\n\n  .toast {\n    position: fixed; bottom: 90px; right: 24px; background: #23a559; color: white; padding: 10px 18px; border-radius: 8px; font-size: 14px; font-weight: 600;\n    opacity: 0; transform: translateY(10px); transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1); z-index: 50;\n    box-shadow: 0 8px 24px rgba(0,0,0,0.5); pointer-events: none;\n  }\n  .toast.show { opacity: 1; transform: translateY(0); }\n  .toast.error { background: #ed4245; }\n\n  .fullscreen-btn {\n    margin-left: auto; background: #22242c; border: 1px solid rgba(88,101,242,0.22); color: #dbdee1; padding: 6px 12px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer;\n    display: inline-flex; align-items: center; gap: 6px; transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);\n  }\n  .fullscreen-btn:hover { background: #5865f2; color: white; transform: scale(1.04); box-shadow: 0 4px 12px rgba(88,101,242,0.4); }\n\n  .loading-msg { text-align: center; color: #949ba4; padding: 40px; font-size: 14px; }\n  ::-webkit-scrollbar { width: 8px; height: 8px; }\n  ::-webkit-scrollbar-track { background: transparent; }\n  ::-webkit-scrollbar-thumb { background: #1a1b1e; border-radius: 4px; }\n  ::-webkit-scrollbar-thumb:hover { background: #111214; }\n\n  /* ===== DISCORD LOOK: flat dark palette, calm hovers ===== */\n  body { background: #313338; }\n\n  /* Server rail */\n  .servers { background: #1e1f22; box-shadow: none; }\n  .server-btn { background: #313338; color: #dbdee1; transition: border-radius 0.15s ease, background 0.15s ease, color 0.15s ease; }\n  .server-btn:hover { border-radius: 16px; background: #5865f2; color: #ffffff; box-shadow: none; }\n  .server-btn.active { border-radius: 16px; background: #5865f2; box-shadow: none; }\n  .server-btn.add-server { background: #313338; color: #23a559; }\n  .server-btn.add-server:hover { background: #23a559; color: #ffffff; box-shadow: none; }\n  .server-separator { background: #35363c; }\n  .server-badge { border-color: #1e1f22; }\n  .server-new-pill { border-color: #1e1f22; }\n\n  /* Channel sidebar */\n  .sidebar { background: #2b2d31; border-right: none; }\n  .sidebar-header { background: #2b2d31; box-shadow: 0 1px 0 rgba(4, 4, 5, 0.2); height: 48px; }\n  .sidebar-category { color: #949ba4; font-weight: 700; letter-spacing: 0.02em; }\n  .sidebar-item {\n    color: #949ba4; font-size: 16px; font-weight: 500; padding: 6px 8px; margin-bottom: 2px; border-radius: 4px;\n    transition: background 0.1s ease, color 0.1s ease;\n  }\n  .sidebar-item:hover { background: #35373c; color: #dbdee1; transform: none; }\n  .sidebar-item.active { background: #404249; color: #ffffff; font-weight: 500; box-shadow: none; }\n  .sidebar-item .icon { color: #80848e; }\n  .sidebar-item.active .icon, .sidebar-item:hover .icon, .sidebar-item.unread .icon { color: #dbdee1; }\n  .unread-badge { background: #f23f43; color: #ffffff; border-radius: 8px; font-weight: 700; box-shadow: none; }\n  .voice-connected-bar { background: #232428; border-bottom: 1px solid #1e1f22; }\n  .user-panel { background: #232428; border-top: none; }\n  .user-panel:hover { background: #2e3035; }\n  .user-settings-icon:hover { background: #35373c; transform: none; }\n\n  /* Chat area */\n  .main { background: #313338; }\n  .chat-header { background: #313338; box-shadow: 0 1px 0 rgba(4, 4, 5, 0.2); color: #f2f3f5; }\n  .fullscreen-btn { background: transparent; border: none; color: #b5bac1; border-radius: 4px; }\n  .fullscreen-btn:hover { background: #35373c; color: #dbdee1; transform: none; box-shadow: none; }\n  .messages { padding: 16px 0 8px; }\n  .message { padding: 4px 16px; margin-top: 0; transition: background 0.06s linear; }\n  .message:hover { background: rgba(4, 4, 5, 0.08); }\n  .message .avatar { transition: none; }\n  .message .avatar:hover { transform: none; }\n  .username { font-size: 16px; font-weight: 500; }\n  .message-text { font-size: 16px; }\n  .code-block { background: #2b2d31; border-color: #1e1f22; }\n  .code-block-head { background: #1e1f22; color: #b5bac1; }\n  .message-image { box-shadow: none; }\n  .message-image img:hover { transform: none; }\n  .message-actions {\n    top: -14px; right: 20px; background: #313338; border: 1px solid #2b2d31; border-radius: 8px;\n    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.24); padding: 2px; gap: 0; animation: none;\n  }\n  .action-btn { border-radius: 4px; transition: background 0.1s ease, color 0.1s ease; }\n  .action-btn:hover { background: #404249; color: #dbdee1; transform: none; }\n  .action-btn.danger:hover { background: #da373c; color: #ffffff; }\n  .reply-composer-bar { background: #2b2d31; border: none; border-radius: 8px 8px 0 0; }\n  .typing-indicator { background: transparent; box-shadow: none; padding-left: 0; }\n\n  /* Composer */\n  .input-box { background: #383a40; border: none; box-shadow: none; border-radius: 8px; padding: 0 16px 0 8px; }\n  .input-box:focus-within { background: #383a40; border: none; box-shadow: none; }\n  .input-box input { color: #dbdee1; font-size: 16px; }\n  .input-box input::placeholder { color: #6d6f78; }\n  .plus-btn { width: 24px; height: 24px; background: #b5bac1; color: #313338; transition: background 0.1s ease, color 0.1s ease; }\n  .plus-btn:hover { background: #dbdee1; color: #313338; transform: none; box-shadow: none; }\n  .plus-menu { background: #111214; border: 1px solid #1e1f22; border-radius: 8px; }\n  .emoji-picker { background: #2b2d31; border-color: #1e1f22; }\n  .emoji-option { background: #383a40; }\n  .emoji-option:hover { transform: none; box-shadow: none; }\n\n  /* Member list */\n  .members { background: #2b2d31; border-left: none; }\n  .members-header { color: #949ba4; box-shadow: none; }\n  .members-list { padding: 0 8px 8px; }\n  .member { border-radius: 4px; gap: 12px; padding: 6px 8px; transition: background 0.1s ease; }\n  .member:hover { background: #35373c; transform: none; }\n  .member-status { border-color: #2b2d31; }\n  .member-name { font-size: 15px; }\n  .owner-badge { background: #f0b232; color: #111214; border-radius: 3px; }\n  .profile-hover-card { background: #232428; border: 1px solid #1e1f22; border-radius: 8px; box-shadow: 0 8px 16px rgba(0, 0, 0, 0.24); animation: none; }\n  .card-header-section { background: #232428; border-radius: 0; margin: 0; }\n  .card-avatar-wrapper { background: #232428; border-color: #232428; box-shadow: none; }\n  .card-btn { border-radius: 3px; }\n  .card-btn:hover { transform: none; box-shadow: none; }\n\n  /* Buttons, modals, login, boot */\n  .btn-primary { border-radius: 3px; transition: background 0.1s ease; }\n  .btn-primary:hover { background: #4752c4; transform: none; box-shadow: none; }\n  .friend-msg-btn:hover, .friend-row:hover .friend-msg-btn { transform: none; }\n  .friend-row:hover { background: #35373c; }\n  .friends-title { letter-spacing: 0.02em; }\n  .reaction-pill:hover { transform: none; box-shadow: none; }\n  .modal-overlay { backdrop-filter: none; background: rgba(0, 0, 0, 0.7); }\n  .modal-box { background: #313338; border: none; border-radius: 8px; box-shadow: 0 8px 16px rgba(0, 0, 0, 0.24); animation: none; }\n  .form-group input, .form-group select { background: #1e1f22; border: 1px solid #1e1f22; }\n  .form-group input:focus { box-shadow: none; }\n  .login-screen { background: radial-gradient(circle at 50% 20%, rgba(88, 101, 242, 0.18), #313338 60%); }\n  .boot-screen { background: radial-gradient(circle at 50% 20%, rgba(88, 101, 242, 0.18), #313338 60%); }\n  .login-box { background: #2b2d31; border: none; border-radius: 8px; box-shadow: 0 8px 16px rgba(0, 0, 0, 0.24); animation: none; }\n  .login-logo { animation: none; box-shadow: inset -4px -4px 10px rgba(0, 0, 0, 0.6); }\n  .profile-option { background: #1e1f22; border-radius: 4px; transition: background 0.1s ease; }\n  .profile-option:hover { background: #35373c; transform: none; border-color: transparent; box-shadow: none; }\n  .toast { border-radius: 6px; box-shadow: 0 8px 16px rgba(0, 0, 0, 0.24); }\n\n  /* Small screens: hide the member list so the chat gets room */\n  @media (max-width: 1000px) {\n    .members { display: none !important; }\n  }\n  @media (max-width: 760px) {\n    .sidebar { width: 200px; }\n  }\n";
  var markup = "\n  <!-- BOOT LOADING SCREEN -->\n  <div class=\"boot-screen\" id=\"bootScreen\">\n    <div class=\"boot-spinner\"></div>\n    <div class=\"boot-title\">Blurple</div>\n    <div class=\"boot-sub\">Loading your chats and accounts…</div>\n    <div class=\"boot-bar\"><div class=\"boot-bar-fill\"></div></div>\n  </div>\n\n  <!-- LOGIN SCREEN -->\n  <div class=\"login-screen\" id=\"loginScreen\">\n    <div class=\"login-box\">\n      <div class=\"login-logo\"></div>\n      <h1 id=\"authTitle\">Welcome to Blurple</h1>\n      <p id=\"authSubtitle\">Sign in with your username &amp; password across any HTML file</p>\n      <div id=\"blurple04Note\" style=\"background:rgba(88,101,242,0.12);border:1px solid rgba(88,101,242,0.32);border-radius:10px;padding:10px 12px;margin-bottom:16px;font-size:12.5px;line-height:1.45;color:#dbdee1;text-align:left;\">\n        <div style=\"font-weight:700;color:#ffffff;margin-bottom:2px;\">Blurple 0.4 Patch Note</div>\n        <div>Blurple 0.4 is out — chats are fresh same with accounts, I made chat messages send much faster with a few new chatting features, and I made an actual working owner panel so I can finally set people as admin. Don't forget the new Links server wink wink.</div>\n      </div>\n\n      <div style=\"display:flex;gap:6px;margin-bottom:16px;background:#1e1f22;padding:4px;border-radius:8px;\">\n        <button type=\"button\" id=\"tabLoginBtn\" class=\"btn-primary\" style=\"flex:1;justify-content:center;\">Sign In</button>\n        <button type=\"button\" id=\"tabRegisterBtn\" class=\"btn-secondary\" style=\"flex:1;\">Create Account</button>\n      </div>\n\n      <div id=\"authFormContainer\" style=\"text-align:left;\">\n        <div class=\"form-group\" style=\"margin-bottom:12px;\">\n          <label>Username</label>\n          <input type=\"text\" id=\"authUsernameInput\" placeholder=\"Enter your username\" autocomplete=\"username\">\n        </div>\n        <div class=\"form-group\" style=\"margin-bottom:12px;\">\n          <label>Password</label>\n          <input type=\"password\" id=\"authPasswordInput\" placeholder=\"Enter your password\" autocomplete=\"current-password\">\n        </div>\n        <div class=\"form-group\" id=\"authConfirmGroup\" style=\"display:none;margin-bottom:14px;\">\n          <label>Confirm Password</label>\n          <input type=\"password\" id=\"authConfirmInput\" placeholder=\"Re-enter password\" autocomplete=\"new-password\">\n        </div>\n        <button type=\"button\" id=\"authSubmitBtn\" class=\"btn-primary\" style=\"width:100%;justify-content:center;padding:11px;font-size:14px;\">Sign In</button>\n      </div>\n\n      <div style=\"margin-top:18px;border-top:1px solid rgba(255,255,255,0.06);padding-top:12px;\">\n        <div style=\"font-size:11px;color:#949ba4;text-transform:uppercase;font-weight:700;margin-bottom:8px;letter-spacing:0.04em;\">Quick Select Account</div>\n        <div class=\"profile-list\" id=\"loginProfileList\" style=\"max-height:170px;margin-bottom:0;\"></div>\n      </div>\n    </div>\n  </div>\n\n\n  <!-- CREATE GROUP CHAT MODAL -->\n  <div class=\"modal-overlay hidden\" id=\"groupChatModal\">\n    <div class=\"modal-box\">\n      <h2>Create Group Chat</h2>\n      <div class=\"form-group\">\n        <label>Group Name</label>\n        <input type=\"text\" id=\"groupChatNameInput\" placeholder=\"e.g. Study Squad, Weekend Games\">\n      </div>\n      <div class=\"form-group\">\n        <label>Select Members to Include</label>\n        <div id=\"groupMemberChecklist\" style=\"display:flex;flex-direction:column;gap:8px;max-height:220px;overflow-y:auto;background:#1e1f22;padding:10px;border-radius:8px;\"></div>\n      </div>\n      <div class=\"modal-buttons\">\n        <button class=\"btn-secondary\" id=\"closeGroupModalBtn\">Cancel</button>\n        <button class=\"btn-primary\" id=\"confirmCreateGroupBtn\">Create Group</button>\n      </div>\n    </div>\n  </div>\n\n  <!-- PASSWORD MODAL (LUKE ONLY) -->\n  <div class=\"modal-overlay hidden\" id=\"passwordModal\">\n    <div class=\"modal-box\" style=\"width:360px;\">\n      <h2>Enter Password</h2>\n      <p id=\"passwordPromptUser\" style=\"color:#949ba4;font-size:14px;margin-bottom:16px;\"></p>\n      <div class=\"form-group\">\n        <input type=\"password\" id=\"profilePasswordInput\" placeholder=\"Enter password\" autocomplete=\"current-password\">\n      </div>\n      <div class=\"modal-buttons\">\n        <button class=\"btn-secondary\" id=\"cancelPasswordBtn\">Cancel</button>\n        <button class=\"btn-primary\" id=\"submitPasswordBtn\">Login</button>\n      </div>\n    </div>\n  </div>\n\n  <!-- OWNER CONSOLE MODAL -->\n  <div class=\"modal-overlay hidden\" id=\"ownerConsoleModal\">\n    <div class=\"modal-box\" style=\"width:580px; max-height:90vh; overflow-y:auto;\">\n      <h2 style=\"display:flex;align-items:center;gap:10px;\">\n        <span style=\"background:#f1c40f;color:#111214;padding:3px 10px;border-radius:4px;font-size:12px;font-weight:800;letter-spacing:0.04em;\">OWNER</span>\n        Owner Control Console\n      </h2>\n\n      <div class=\"form-group\">\n        <label>Server Controls</label>\n        <div style=\"display:flex;gap:8px;flex-wrap:wrap;\">\n          <button type=\"button\" class=\"btn-primary\" id=\"ownerToggleLockdownBtn\">Toggle Server Lockdown</button>\n          <button type=\"button\" class=\"btn-primary\" style=\"background:#ed4245;\" id=\"ownerClearCurrentChannelBtn\">Clear Current Channel</button>\n          <button type=\"button\" class=\"btn-primary\" style=\"background:#faa61a;\" id=\"ownerAnnounceBtn\">Send Announcement</button>\n        </div>\n      </div>\n\n      <div class=\"form-group\">\n        <label>Quick Actions</label>\n        <div style=\"display:flex;gap:8px;flex-wrap:wrap;\">\n          <button type=\"button\" class=\"btn-primary\" id=\"ownerRefreshStateBtn\">Force Sync State</button>\n          <button type=\"button\" class=\"btn-primary\" style=\"background:#23a559;\" id=\"ownerTestNotifBtn\">Test Notification</button>\n          <button type=\"button\" class=\"btn-primary\" style=\"background:#ed4245;\" id=\"ownerResetAccountsBtn\">Reset All Accounts (Keep Luke)</button>\n        </div>\n      </div>\n\n      <div class=\"form-group\">\n        <label>Manage Members (Role / Timeout / Ban / Kick / Wipe)</label>\n        <div id=\"ownerMemberManagementList\" style=\"display:flex;flex-direction:column;gap:8px;max-height:340px;overflow-y:auto;background:#1e1f22;padding:10px;border-radius:8px;\"></div>\n      </div>\n\n      <div class=\"modal-buttons\">\n        <button type=\"button\" class=\"btn-primary\" id=\"closeOwnerConsoleBtn\">Close</button>\n      </div>\n    </div>\n  </div>\n\n  <!-- PROFILE CUSTOMIZATION MODAL -->\n  <div class=\"modal-overlay hidden\" id=\"profileModal\">\n    <div class=\"modal-box\" style=\"width:480px;\">\n      <h2>Edit Your Profile</h2>\n\n      <div class=\"profile-live-preview\" id=\"profileLivePreview\">\n        <img src=\"\" referrerpolicy=\"no-referrer\" class=\"profile-preview-banner\" id=\"profilePreviewBanner\">\n        <div class=\"profile-preview-body\">\n          <div style=\"display:flex;align-items:flex-end;justify-content:space-between;gap:10px;\">\n            <div class=\"profile-preview-avatar-btn\" id=\"profilePreviewAvatar\" title=\"Click to adjust & crop avatar/GIF\"></div>\n            <div style=\"display:flex;gap:6px;margin-top:8px;\">\n              <button class=\"btn-primary\" id=\"openAvatarCropperBtn\" type=\"button\" style=\"font-size:12px;padding:6px 10px;\">Crop / Adjust PFP</button>\n              <button class=\"btn-primary\" id=\"uploadAvatarFileBtn\" type=\"button\" style=\"font-size:12px;padding:6px 10px;background:#2b2d31;\">Upload Image / GIF</button>\n            </div>\n          </div>\n          <div style=\"margin-top:10px;display:flex;align-items:center;gap:8px;\">\n            <span id=\"profilePreviewName\" style=\"font-size:17px;font-weight:700;color:#ffffff;\">User</span>\n            <span id=\"profilePreviewBadge\" class=\"custom-badge\" style=\"display:none;\"></span>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"form-group\">\n        <label>Display Name</label>\n        <input type=\"text\" id=\"editNameInput\">\n      </div>\n      <div class=\"form-group\">\n        <label>Profile Picture / GIF URL</label>\n        <div style=\"display:flex;gap:8px;\">\n          <input type=\"text\" id=\"editAvatarInput\" placeholder=\"https://... (.gif, .png, .jpg, .webp)\" style=\"flex:1;\">\n          <button class=\"btn-secondary\" id=\"clearAvatarBtn\" type=\"button\" style=\"padding:8px 10px;color:#ed4245;\">Remove</button>\n        </div>\n      </div>\n      <div class=\"form-group\">\n        <label>Profile Banner / Sleek Tablist Background URL</label>\n        <div style=\"display:flex;gap:8px;\">\n          <input type=\"text\" id=\"editBannerInput\" placeholder=\"https://...\" style=\"flex:1;\">\n          <button class=\"btn-primary\" id=\"uploadBannerFileBtn\" type=\"button\" style=\"white-space:nowrap;\">Upload Banner</button>\n        </div>\n      </div>\n      <div class=\"form-group\">\n        <label>Custom Badge Text (Optional, e.g. RBRN)</label>\n        <input type=\"text\" id=\"editBadgeTextInput\" placeholder=\"e.g. VIP / RBRN\">\n      </div>\n      <div class=\"form-group\">\n        <label>Theme Color / Gradient CSS (Hex or Linear Gradient)</label>\n        <input type=\"text\" id=\"editColorInput\" placeholder=\"#5865f2 or linear-gradient(135deg, #a855f7, #ec4899)\">\n      </div>\n      <div class=\"form-group\">\n        <label>Rich Presence — Playing Game / Activity</label>\n        <input type=\"text\" id=\"editRpGameInput\" placeholder=\"e.g. Snake Arcade, Flappy Blurple, 2048\">\n      </div>\n      <div class=\"form-group\">\n        <label>Rich Presence — Status / Match Details</label>\n        <input type=\"text\" id=\"editRpDetailsInput\" placeholder=\"e.g. High score push • Gaming Server\">\n      </div>\n      <div class=\"form-group\">\n        <label>Private Profile Password (Stored Locally Only)</label>\n        <input type=\"password\" id=\"editPrivatePassInput\" placeholder=\"Leave blank to keep current password\" autocomplete=\"new-password\">\n      </div>\n      <div class=\"modal-buttons\" style=\"justify-content:space-between;\">\n        <button class=\"btn-secondary\" id=\"logoutProfileBtn\" style=\"color:#ed4245;\">Log Out</button>\n        <div style=\"display:flex;gap:12px;\">\n          <button class=\"btn-secondary\" id=\"closeProfileModal\">Cancel</button>\n          <button class=\"btn-primary\" id=\"saveProfileBtn\">Save Changes</button>\n        </div>\n      </div>\n    </div>\n  </div>\n\n  <!-- DISCORD-STYLE EDIT IMAGE / CROPPER MODAL -->\n  <div class=\"modal-overlay hidden\" id=\"imageEditorModal\" style=\"z-index:2500;\">\n    <div class=\"image-editor-box\">\n      <div class=\"image-editor-header\">\n        <span>Edit Image</span>\n        <button type=\"button\" class=\"image-editor-close\" id=\"closeImageEditorBtn\" title=\"Close\">&times;</button>\n      </div>\n      <div class=\"image-editor-stage\">\n        <div class=\"crop-viewport\" id=\"cropViewport\">\n          <img id=\"cropTargetImg\" src=\"\" alt=\"Avatar Preview\" referrerpolicy=\"no-referrer\" draggable=\"false\">\n          <div class=\"crop-circle-mask\"></div>\n        </div>\n      </div>\n      <div class=\"image-editor-controls\">\n        <svg class=\"icon-svg-sm\" viewBox=\"0 0 24 24\" style=\"color:#b5bac1;\"><path d=\"M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z\"/></svg>\n        <input type=\"range\" class=\"crop-zoom-slider\" id=\"cropZoomSlider\" min=\"1\" max=\"3\" step=\"0.01\" value=\"1\">\n        <svg class=\"icon-svg-lg\" viewBox=\"0 0 24 24\" style=\"color:#b5bac1;\"><path d=\"M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z\"/></svg>\n        <button type=\"button\" class=\"crop-rotate-btn\" id=\"cropRotateBtn\" title=\"Rotate 90°\">\n          <svg class=\"icon-svg\" viewBox=\"0 0 24 24\"><path d=\"M7.11 8.53L5.7 7.11C4.8 8.27 4.24 9.61 4.07 11h2.02c.14-.87.49-1.72 1.02-2.47zM6.09 13H4.07c.17 1.39.72 2.73 1.62 3.89l1.41-1.42c-.52-.75-.87-1.59-1.01-2.47zm1.01 5.32c1.16.9 2.51 1.44 3.9 1.61V17.9c-.87-.15-1.71-.49-2.46-1.03L7.1 18.32zM13 4.07V1L8.45 5.55 13 10V6.09c2.84.48 5 2.94 5 5.91s-2.16 5.43-5 5.91v2.02c3.95-.49 7-3.85 7-7.93s-3.05-7.44-7-7.93z\"/></svg>\n        </button>\n      </div>\n      <div class=\"image-editor-footer\">\n        <button type=\"button\" class=\"crop-reset-btn\" id=\"cropResetBtn\">Reset</button>\n        <div style=\"display:flex;align-items:center;gap:14px;\">\n          <button type=\"button\" class=\"btn-secondary\" id=\"cancelImageEditorBtn\">Cancel</button>\n          <button type=\"button\" class=\"crop-apply-btn\" id=\"applyImageEditorBtn\">Apply</button>\n        </div>\n      </div>\n    </div>\n  </div>\n\n  <!-- HOVER PROFILE CARD -->\n  <div class=\"profile-hover-card\" id=\"profileHoverCard\">\n    <img src=\"\" referrerpolicy=\"no-referrer\" class=\"card-banner\" id=\"hoverCardBanner\">\n    <div class=\"card-header-section\">\n      <div class=\"card-avatar-wrapper\" id=\"hoverCardAvatarWrap\"></div>\n      <div class=\"card-body\">\n        <div class=\"card-username\" id=\"hoverCardName\">Username</div>\n        <div class=\"card-role\" id=\"hoverCardRole\">Student</div>\n        <div class=\"card-actions\" id=\"hoverCardActions\"></div>\n      </div>\n    </div>\n  </div>\n\n  <!-- TENOR GIF EMOJI PICKER POPUP -->\n  <div class=\"emoji-picker\" id=\"emojiPicker\">\n    <div class=\"emoji-option\" data-emoji=\"https://media1.tenor.com/m/lH1hSo7msrsAAAAi/cool-%D1%82%D1%8B.gif\"><img src=\"https://media1.tenor.com/m/lH1hSo7msrsAAAAi/cool-%D1%82%D1%8B.gif\" referrerpolicy=\"no-referrer\" title=\"Cool\"></div>\n    <div class=\"emoji-option\" data-emoji=\"https://media1.tenor.com/m/HViZvKZWrj0AAAAi/crine.gif\"><img src=\"https://media1.tenor.com/m/HViZvKZWrj0AAAAi/crine.gif\" referrerpolicy=\"no-referrer\" title=\"Crine\"></div>\n    <div class=\"emoji-option\" data-emoji=\"https://media1.tenor.com/m/89jKLhtbnmIAAAAi/really-sus.gif\"><img src=\"https://media1.tenor.com/m/89jKLhtbnmIAAAAi/really-sus.gif\" referrerpolicy=\"no-referrer\" title=\"Really Sus\"></div>\n    <div class=\"emoji-option\" data-emoji=\"https://media1.tenor.com/m/LdPbZpdBo9QAAAAi/indiangameror-47977-blue-emoji.gif\"><img src=\"https://media1.tenor.com/m/LdPbZpdBo9QAAAAi/indiangameror-47977-blue-emoji.gif\" referrerpolicy=\"no-referrer\" title=\"Blue Emoji\"></div>\n    <div class=\"emoji-option\" data-emoji=\"https://media1.tenor.com/m/r0CKwcNvts0AAAAi/blue.gif\"><img src=\"https://media1.tenor.com/m/r0CKwcNvts0AAAAi/blue.gif\" referrerpolicy=\"no-referrer\" title=\"Blue\"></div>\n  </div>\n\n  <!-- SERVERS -->\n  <div class=\"servers\">\n    <div class=\"server-btn-wrap\" id=\"homeBtnWrap\">\n      <div class=\"server-btn\" id=\"homeBtn\" title=\"Direct Messages\">\n        <svg class=\"icon-svg-lg\" viewBox=\"0 0 24 24\"><path d=\"M12 3C6.48 3 2 6.58 2 11c0 2.39 1.32 4.54 3.43 6.02-.17 1.13-.7 2.26-1.45 3.16-.25.3-.04.77.35.75 1.83-.09 3.63-.67 5.01-1.58.85.16 1.74.25 2.66.25 5.52 0 10-3.58 10-8s-4.48-8-10-8z\"/></svg>\n      </div>\n      <span class=\"server-badge\" id=\"homeUnreadBadge\" style=\"display:none\">0</span>\n    </div>\n    <div class=\"server-separator\"></div>\n    <div class=\"server-btn-wrap active\" id=\"serverBtnWrap\">\n      <div class=\"server-btn active\" id=\"serverBtn\" title=\"Blurple\">\n        <div class=\"blurple-sphere\"></div>\n      </div>\n      <span class=\"server-badge\" id=\"serverUnreadBadge\" style=\"display:none\">0</span>\n    </div>\n    <div class=\"server-btn-wrap\">\n      <div class=\"server-btn\" title=\"Community\">\n        <svg class=\"icon-svg\" viewBox=\"0 0 24 24\"><path d=\"M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm3.5 11.5a1.5 1.5 0 1 1 1.5-1.5 1.5 1.5 0 0 1-1.5 1.5zm-7 0A1.5 1.5 0 1 1 10 12a1.5 1.5 0 0 1-1.5 1.5z\"/></svg>\n      </div>\n    </div>\n    <div class=\"server-btn-wrap\" id=\"gamingServerBtnWrap\">\n      <div class=\"server-btn\" id=\"gamingServerBtn\" title=\"Gaming Server & Arcade\">\n        <svg class=\"icon-svg\" viewBox=\"0 0 24 24\"><path d=\"M21 6H3a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm-10 7H9v2H7v-2H5v-2h2V9h2v2h2v2zm4.5 1a1.5 1.5 0 1 1 1.5-1.5 1.5 1.5 0 0 1-1.5 1.5zm3-2a1.5 1.5 0 1 1 1.5-1.5 1.5 1.5 0 0 1-1.5 1.5z\"/></svg>\n      </div>\n      <span class=\"server-badge\" id=\"gamingUnreadBadge\" style=\"display:none\">0</span>\n    </div>\n    <div class=\"server-btn-wrap\" id=\"linksServerBtnWrap\">\n      <div class=\"server-btn\" id=\"linksServerBtn\" title=\"Link Sharing\">\n        <svg class=\"icon-svg\" viewBox=\"0 0 24 24\"><path d=\"M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z\"/></svg>\n      </div>\n      <span class=\"server-new-pill\" id=\"linksNewTag\">New</span>\n      <span class=\"server-badge\" id=\"linksUnreadBadge\" style=\"display:none\">0</span>\n    </div>\n    <div class=\"server-separator\"></div>\n    <div class=\"server-btn add-server\" title=\"Add Server\">\n      <svg class=\"icon-svg-lg\" viewBox=\"0 0 24 24\"><path d=\"M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z\"/></svg>\n    </div>\n  </div>\n\n  <div class=\"sidebar\" id=\"sidebar\"></div>\n\n  <div class=\"main\">\n    <div class=\"chat-header\">\n      <span class=\"hash\" id=\"headerIcon\"></span>\n      <span id=\"channelName\">announcements</span>\n      <button class=\"fullscreen-btn\" id=\"fullscreenBtn\">\n        <svg class=\"icon-svg-sm\" viewBox=\"0 0 24 24\"><path d=\"M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z\"/></svg>\n        <span>Fullscreen</span>\n      </button>\n    </div>\n\n    <div class=\"messages\" id=\"messages\"></div>\n\n    <!-- TYPING INDICATOR -->\n    <div class=\"typing-indicator\" id=\"typingIndicator\">\n      <span id=\"typingUser\">User</span> is typing\n      <span class=\"typing-dots\"><span></span><span></span><span></span></span>\n    </div>\n\n    <div class=\"input-area\" id=\"inputArea\">\n      <div class=\"plus-menu\" id=\"plusMenu\">\n        <div class=\"menu-item\" id=\"uploadImageBtn\">\n          <svg class=\"icon-svg\" viewBox=\"0 0 24 24\"><path d=\"M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z\"/></svg>\n          <span>Upload Image / GIF</span>\n        </div>\n        <div class=\"menu-item\" id=\"insertSlidesImageBtn\">\n          <svg class=\"icon-svg\" viewBox=\"0 0 24 24\"><path d=\"M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5.04-6.71l-2.75 3.54-1.96-2.36L6.5 17h11l-3.54-4.71z\"/></svg>\n          <span>Insert Google Slides GIF URL</span>\n        </div>\n      </div>\n      <div class=\"reply-composer-bar\" id=\"replyComposerBar\">\n        <div class=\"reply-composer-info\">\n          <span>Replying to <strong id=\"replyTargetUser\" style=\"color:#ffffff;\">@User</strong></span>\n          <span class=\"reply-composer-snippet\" id=\"replyTargetSnippet\"></span>\n        </div>\n        <button type=\"button\" class=\"reply-cancel-btn\" id=\"cancelReplyBtn\" title=\"Cancel Reply\">&times;</button>\n      </div>\n      <div class=\"input-box\" id=\"inputBoxContainer\">\n        <button class=\"plus-btn\" id=\"plusBtn\" title=\"Attach\">\n          <svg class=\"icon-svg\" viewBox=\"0 0 24 24\"><path d=\"M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z\"/></svg>\n        </button>\n        <input type=\"text\" id=\"messageInput\" placeholder=\"Message #announcements\" autocomplete=\"off\">\n      </div>\n    </div>\n  </div>\n\n  <div class=\"members\" id=\"membersPanel\">\n    <div class=\"members-header\" id=\"membersHeader\">Members</div>\n    <div class=\"members-list\" id=\"membersList\"></div>\n  </div>\n\n  <input type=\"file\" id=\"fileInput\" accept=\"image/*\" style=\"display:none\">\n  <input type=\"file\" id=\"avatarFileInput\" accept=\"image/*,.gif\" style=\"display:none\">\n  <input type=\"file\" id=\"bannerFileInput\" accept=\"image/*\" style=\"display:none\">\n  <div class=\"toast\" id=\"toast\"></div>\n\n";
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);
  var tpl = document.createElement("template");
  tpl.innerHTML = markup;
  document.body.appendChild(tpl.content);
})();
  const FIREBASE_DB_URL = "https://blurple-ec5b3-default-rtdb.firebaseio.com";
  const STATE_CHANNEL = "__blurple_state_v5__";

  /* Boot loading screen: show for at least 5 seconds while data loads */
  (function initBootScreen() {
    const bootScreen = document.getElementById('bootScreen');
    if (!bootScreen) return;
    const MIN_MS = 5000;
    const MAX_MS = 9000;
    const start = Date.now();
    let hidden = false;
    function hideBoot() {
      if (hidden) return;
      hidden = true;
      bootScreen.classList.add('boot-hide');
      setTimeout(() => { if (bootScreen.parentNode) bootScreen.parentNode.removeChild(bootScreen); }, 450);
    }
    function checkBoot() {
      if (window.__blurplePrefetchDone && Date.now() - start >= MIN_MS) hideBoot();
    }
    window.__blurpleBootCheck = checkBoot;
    const minTimer = setInterval(() => {
      if (Date.now() - start >= MIN_MS) { clearInterval(minTimer); checkBoot(); }
    }, 100);
    setTimeout(hideBoot, MAX_MS);
  })();

  function encodeFirebasePath(path) {
    return String(path)
      .split('/')
      .filter(Boolean)
      .map(seg => encodeURIComponent(seg))
      .join('/');
  }

  async function fbGet(path) {
    const cleanPath = encodeFirebasePath(path);
    const url = `${FIREBASE_DB_URL}/${cleanPath}.json?t=${Date.now()}`;
    const res = await fetch(url, { method: 'GET' });
    if (!res.ok) throw new Error(`Firebase GET ${cleanPath} failed: ${res.status}`);
    return await res.json();
  }

  async function fbPut(path, payload) {
    const cleanPath = encodeFirebasePath(path);
    const url = `${FIREBASE_DB_URL}/${cleanPath}.json`;
    const res = await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error(`Firebase PUT ${cleanPath} failed: ${res.status}`);
    return await res.json();
  }

  async function fbPatch(path, payload) {
    const cleanPath = encodeFirebasePath(path);
    const url = `${FIREBASE_DB_URL}/${cleanPath}.json`;
    const res = await fetch(url, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error(`Firebase PATCH ${cleanPath} failed: ${res.status}`);
    return await res.json();
  }

  function flattenFirebaseMessages(messagesRoot) {
    const list = [];
    if (!messagesRoot || typeof messagesRoot !== 'object') return list;
    Object.entries(messagesRoot).forEach(([chKey, chBucket]) => {
      if (!chBucket || typeof chBucket !== 'object') return;
      Object.entries(chBucket).forEach(([mKey, mVal]) => {
        if (!mVal || typeof mVal !== 'object') return;
        list.push({
          msgId: mVal.msgId || mKey,
          channel: mVal.channel || chKey,
          username: mVal.username || 'Unknown',
          message: mVal.message ?? '',
          timestamp: mVal.timestamp || '',
          replyTo: mVal.replyTo || null
        });
      });
    });
    list.sort((a, b) => {
      const ta = Date.parse(a.timestamp || '') || 0;
      const tb = Date.parse(b.timestamp || '') || 0;
      if (ta !== tb) return ta - tb;
      return String(a.msgId).localeCompare(String(b.msgId));
    });
    return list;
  }

  function flattenFirebaseStateSnapshots(stateRoot) {
    const list = [];
    if (!stateRoot || typeof stateRoot !== 'object') return list;
    Object.entries(stateRoot).forEach(([sKey, sVal]) => {
      if (!sVal || typeof sVal !== 'object') return;
      const serialized = typeof sVal.message === 'string'
        ? sVal.message
        : JSON.stringify(sVal.payload || sVal);
      list.push({
        msgId: sVal.msgId || sKey,
        channel: STATE_CHANNEL,
        username: sVal.username || 'System',
        message: serialized,
        timestamp: sVal.timestamp || ''
      });
    });
    list.sort((a, b) => {
      const ta = Date.parse(a.timestamp || '') || 0;
      const tb = Date.parse(b.timestamp || '') || 0;
      if (ta !== tb) return ta - tb;
      return String(a.msgId).localeCompare(String(b.msgId));
    });
    return list;
  }
  const DEFAULT_BANNER = "https://media1.tenor.com/m/Ae4p23UAo0gAAAAd/chill-calm.gif";

  const PFP_LUKE = "https://media1.tenor.com/m/n9_qaRbFXM8AAAAC/jujutsu-kaisen-cursed-clash-cursed-clash.gif";
  const PFP_LUCAS = "https://media1.tenor.com/m/7LfXC60OyVkAAAAd/cyberpunk-cyberpunk-anime.gif";
  const PFP_VINCENT = "https://media1.tenor.com/m/Izv02-HrIZEAAAAd/fdp.gif";
  const PFP_OSCAR = "https://media1.tenor.com/m/ibQO0QTyULgAAAAC/wazaa.gif";
  const PFP_ANGEL = "https://media1.tenor.com/m/I0QDOecGzX8AAAAC/joe-bart-joe.gif";
  const PFP_DAX = "https://media1.tenor.com/m/In0NIiScPysAAAAC/head.gif";
  const JACK_GRUB_PFP = "https://media1.tenor.com/m/ySAZN2WdgJsAAAAC/hollowknight-grub.gif";

  const SERVER_CHANNELS = ["announcements", "general", "random", "memes", "bots"];
  const GAMING_CHANNELS = ["arcade-hub", "game-chat", "high-scores", "lfg"];
  const LINK_CHANNELS = ["web-links", "game-links"];
  const ALL_TEXT_CHANNELS = [...SERVER_CHANNELS, ...GAMING_CHANNELS, ...LINK_CHANNELS];

  const GN_ZONES_URLS = [
    "https://cdn.jsdelivr.net/gh/freebuisness/assets@main/zones.json",
    "https://cdn.jsdelivr.net/gh/freebuisness/assets@latest/zones.json",
    "https://cdn.jsdelivr.net/gh/freebuisness/assets@master/zones.json",
    "https://cdn.jsdelivr.net/gh/freebuisness/assets/zones.json"
  ];
  const GN_COVER_URL = "https://cdn.jsdelivr.net/gh/freebuisness/covers@main";
  const GN_HTML_URL = "https://cdn.jsdelivr.net/gh/freebuisness/html@main";

  // Built-in Blurple games (always shown first in Arcade)
  const CUSTOM_BLURPLE_GAMES = [
    {
      id: -101,
      name: "Nitro Car",
      author: "Blurple Arcade",
      // Direct game payload used by the original Nitro Car launcher
      url: "https://cdn.jsdelivr.net/gh/schoolflashx/cfgazfa@8d3e17cc67f79b5170ad099fd81201ade2184ad7/Images/2.xml",
      cover: "https://media1.tenor.com/m/3WO0GCZ4emMAAAAC/1.gif",
      special: ["multiplayer"],
      featured: true
    }
  ];

  let GN_ZONES = [];
  let GN_POPULARITY = {};
  let GN_LOADING_PROMISE = null;
  let GN_ACTIVE_ZONE = null;
  let GN_SEARCH_QUERY = "";
  let GN_SORT_BY = "name";
  let GN_TAG_FILTER = "none";

  function injectCustomBlurpleGames(zones) {
    const list = Array.isArray(zones) ? zones.slice() : [];
    CUSTOM_BLURPLE_GAMES.forEach(custom => {
      const exists = list.some(z => String(z.id) === String(custom.id) || (z.name || "").toLowerCase() === custom.name.toLowerCase());
      if (!exists) list.unshift({ ...custom });
    });
    return list;
  }

  const ICONS = {
    hash: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M5.88 21l1.54-7H3.5l.44-2h3.92l1.12-5H5.06l.44-2h3.92l1.1-5h2.04l-1.1 5h4.1l1.1-5h2.04l-1.1 5h3.88l-.44 2h-3.88l-1.12 5h3.88l-.44 2h-3.88l-1.54 7h-2.04l1.54-7h-4.1l-1.54 7H5.88zm4.54-9h4.1l1.12-5h-4.1l-1.12 5z"/></svg>`,
    speaker: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`,
    friends: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>`,
    at: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10h5v-2h-5c-4.34 0-8-3.66-8-8s3.66-8 8-8 8 3.66 8 8v1.43c0 .79-.71 1.57-1.5 1.57s-1.5-.78-1.5-1.57V12c0-2.76-2.24-5-5-5s-5 2.24-5 5 2.24 5 5 5c1.38 0 2.64-.56 3.54-1.47.65.89 1.77 1.47 2.96 1.47 1.97 0 3.5-1.6 3.5-3.57V12c0-5.52-4.48-10-10-10zm0 13c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/></svg>`,
    gear: `<svg class="icon-svg-sm" viewBox="0 0 24 24"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c-.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>`,
    chatBubble: `<svg class="icon-svg-sm" viewBox="0 0 24 24"><path d="M12 3C6.48 3 2 6.58 2 11c0 2.39 1.32 4.54 3.43 6.02-.17 1.13-.7 2.26-1.45 3.16-.25.3-.04.77.35.75 1.83-.09 3.63-.67 5.01-1.58.85.16 1.74.25 2.66.25 5.52 0 10-3.58 10-8s-4.48-8-10-8z"/></svg>`,
    plusSm: `<svg class="icon-svg-sm" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>`,
    fullscreenEnter: `<svg class="icon-svg-sm" viewBox="0 0 24 24"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>`,
    fullscreenExit: `<svg class="icon-svg-sm" viewBox="0 0 24 24"><path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/></svg>`,
    smile: `<svg class="icon-svg-sm" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/></svg>`,
    pin: `<svg class="icon-svg-sm" viewBox="0 0 24 24"><path d="M16 9V4l1-1V2H7v1l1 1v5l-2 3v2h5v6l1 1 1-1v-6h5v-2l-2-3z"/></svg>`,
    trash: `<svg class="icon-svg-sm" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>`,
    mic: `<svg class="icon-svg-sm" viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 14.2 14.47 16 12 16s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V20c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/></svg>`,
    headset: `<svg class="icon-svg-sm" viewBox="0 0 24 24"><path d="M12 1a9 9 0 0 0-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2a7 7 0 0 1 14 0v2h-4v8h3c1.66 0 3-1.34 3-3v-7a9 9 0 0 0-9-9z"/></svg>`,
    phoneDisconnect: `<svg class="icon-svg-sm" viewBox="0 0 24 24"><path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08c-.18-.18-.29-.43-.29-.71 0-.28.11-.53.29-.71C3.34 8.78 7.46 7 12 7s8.66 1.78 11.71 4.66c.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.11-.7-.28-.79-.73-1.68-1.36-2.66-1.85-.33-.16-.56-.51-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z"/></svg>`,
    link: `<svg class="icon-svg-sm" viewBox="0 0 24 24"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>`,
    reply: `<svg class="icon-svg-sm" viewBox="0 0 24 24"><path d="M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z"/></svg>`,
    copy: `<svg class="icon-svg-sm" viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>`
  };

  const DEFAULT_PROFILES = {};

  const DEFAULT_MEMBERS = [];

  let memoryFallbackStore = {};
  function safeGetStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return memoryFallbackStore[key] || fallback;
  }

  let PROFILES = safeGetStorage('blurple_profiles_v5', JSON.parse(JSON.stringify(DEFAULT_PROFILES)));
  let OTHER_MEMBERS = safeGetStorage('blurple_members_v5', JSON.parse(JSON.stringify(DEFAULT_MEMBERS)));
  let FRIENDS_LIST = safeGetStorage('blurple_friends_v5', []);
  let LAST_READ_COUNTS = safeGetStorage('blurple_last_read_v5', {});
  let MESSAGE_REACTIONS = safeGetStorage('blurple_reactions_v5', {});
  let PINNED_MESSAGES = safeGetStorage('blurple_pins_v5', {});
  let DELETED_MESSAGES = safeGetStorage('blurple_deleted_v5', []);
  let GROUP_CHATS = safeGetStorage('blurple_groups_v5', []);
  let DELETED_GROUPS = safeGetStorage('blurple_deleted_groups_v5', []);
  let RICH_PRESENCE = safeGetStorage('blurple_rp_v1', {});
  let GAME_HIGH_SCORES = safeGetStorage('blurple_highscores_v1', {});
  let UNREAD_COUNTS = {};
  let INITIAL_SYNC_DONE = false;
  let LAST_APPLIED_STATE_ID = "";
  let USER_TIMEOUTS = safeGetStorage('blurple_timeouts_v1', {});
  let BANNED_USERS = safeGetStorage('blurple_bans_v1', []);
  let SERVER_SETTINGS = safeGetStorage('blurple_settings_v1', { lockdown: false });

  function isOwnerName(name) {
    return Boolean(name && String(name).trim().toLowerCase() === "luke");
  }

  function isCurrentUserOwner() {
    return Boolean(currentProfile && isOwnerName(currentProfile.name));
  }

  /* =========================================================
     RHOMBUS AI BOT (Google Apps Script backend)
     ========================================================= */
  const RHOMBUS_ENDPOINT = "https://script.google.com/macros/s/AKfycbyixZDQ50FjfCS-6SIAo05N9K03UdF6Uueze83bsSK1zImbs8-0i_6EjTa9z08dE-bVhA/exec";
  const RHOMBUS_SECRET = "Jarvis";
  const RHOMBUS_PFP = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' fill='%230f1115'/><polygon points='32,5 59,32 32,59 5,32' fill='%238b5cf6'/><polygon points='32,16 48,32 32,48 16,32' fill='%23c4b5fd'/><polygon points='32,24 40,32 32,40 24,32' fill='%235865f2'/></svg>";
  const RHOMBUS_PROFILE = {
    name: "Rhombus",
    color: "#8b5cf6",
    pfp: RHOMBUS_PFP,
    banner: DEFAULT_BANNER,
    badge: "BOT",
    pfpCrop: null
  };
  let RHOMBUS_BUSY = false;

  function isAdminOrOwnerName(name) {
    if (!name) return false;
    if (isOwnerName(name)) return true;
    const m = getMemberByName(name);
    return Boolean(m && (m.activity === "Owner" || m.activity === "Admin" || m.activity === "Moderator"));
  }

  function getActiveTimeoutMs(name) {
    if (!name || isOwnerName(name)) return 0;
    const key = name.toLowerCase().trim();
    const until = Number(USER_TIMEOUTS[key] || 0);
    if (until > Date.now()) return until - Date.now();
    if (until > 0) {
      delete USER_TIMEOUTS[key];
      saveStorageLocal();
    }
    return 0;
  }

  function isUserBanned(name) {
    if (!name || isOwnerName(name)) return false;
    return BANNED_USERS.includes(name.toLowerCase().trim());
  }

  function formatRemainingTime(ms) {
    const totalSec = Math.max(1, Math.ceil(ms / 1000));
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    if (mins >= 60) {
      const hrs = Math.floor(mins / 60);
      return `${hrs}h ${mins % 60}m`;
    }
    return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
  }

  function normalizeProfilesAndMembers() {
    Object.keys(PROFILES).forEach(k => {
      const p = PROFILES[k];
      if (!p || !p.name) return;
      if (isOwnerName(p.name)) {
        p.badge = "OWNER";
      } else if (p.badge === "OWNER") {
        p.badge = "";
      }
    });

    OTHER_MEMBERS.forEach(m => {
      const lname = m.name.toLowerCase().trim();
      if (isOwnerName(m.name)) {
        m.activity = "Owner";
        m.badge = "OWNER";
      } else {
        if (m.activity === "Owner") m.activity = "Member";
        if (!m.activity) m.activity = "Member";
        if (m.badge === "OWNER") m.badge = "";
      }

      const prof = PROFILES[lname] || Object.values(PROFILES).find(p => p.name.toLowerCase().trim() === lname);
      if (prof) {
        if (prof.pfp) m.pfp = prof.pfp;
        if (prof.pfpCrop !== undefined) m.pfpCrop = prof.pfpCrop;
        if (prof.banner) m.banner = prof.banner;
        if (prof.badge !== undefined) m.badge = isOwnerName(m.name) ? "OWNER" : prof.badge;
        if (prof.color) m.color = prof.color;
      }
    });
  }
  normalizeProfilesAndMembers();

  function saveStorageLocal() {
    try {
      localStorage.setItem('blurple_profiles_v5', JSON.stringify(PROFILES));
      localStorage.setItem('blurple_members_v5', JSON.stringify(OTHER_MEMBERS));
      localStorage.setItem('blurple_friends_v5', JSON.stringify(FRIENDS_LIST));
      localStorage.setItem('blurple_last_read_v5', JSON.stringify(LAST_READ_COUNTS));
      localStorage.setItem('blurple_reactions_v5', JSON.stringify(MESSAGE_REACTIONS));
      localStorage.setItem('blurple_pins_v5', JSON.stringify(PINNED_MESSAGES));
      localStorage.setItem('blurple_deleted_v5', JSON.stringify(DELETED_MESSAGES));
      localStorage.setItem('blurple_groups_v5', JSON.stringify(GROUP_CHATS));
      localStorage.setItem('blurple_deleted_groups_v5', JSON.stringify(DELETED_GROUPS));
      localStorage.setItem('blurple_timeouts_v1', JSON.stringify(USER_TIMEOUTS));
      localStorage.setItem('blurple_bans_v1', JSON.stringify(BANNED_USERS));
      localStorage.setItem('blurple_settings_v1', JSON.stringify(SERVER_SETTINGS));
    } catch (e) {
      memoryFallbackStore['blurple_profiles_v5'] = PROFILES;
      memoryFallbackStore['blurple_members_v5'] = OTHER_MEMBERS;
    }
  }
  saveStorageLocal();

  async function syncGlobalStateToCloud() {
    normalizeProfilesAndMembers();
    saveStorageLocal();
    const syncedProfiles = {};
    Object.keys(PROFILES).forEach(k => {
      const p = PROFILES[k] || {};
      const isLuke = isOwnerName(p.name);
      syncedProfiles[k] = {
        name: p.name,
        color: p.color || "#5865f2",
        pfp: p.pfp || null,
        pfpCrop: p.pfpCrop || null,
        banner: p.banner || DEFAULT_BANNER,
        badge: isLuke ? "OWNER" : (p.badge || ""),
        passSalt: p.passSalt || "",
        passHash: p.passHash || ""
      };
    });
    const statePayload = {
      profiles: syncedProfiles,
      members: OTHER_MEMBERS,
      groups: GROUP_CHATS,
      deletedGroups: DELETED_GROUPS,
      reactions: MESSAGE_REACTIONS,
      pins: PINNED_MESSAGES,
      deleted: DELETED_MESSAGES,
      richPresence: RICH_PRESENCE,
      highScores: GAME_HIGH_SCORES,
      timeouts: USER_TIMEOUTS,
      bans: BANNED_USERS,
      settings: SERVER_SETTINGS
    };
    const stateId = 'state_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
    LAST_APPLIED_STATE_ID = stateId;
    try {
      await fbPut(`state/${stateId}`, {
        channel: STATE_CHANNEL,
        username: currentProfile ? currentProfile.name : "System",
        message: JSON.stringify(statePayload),
        msgId: stateId,
        timestamp: new Date().toISOString()
      });
    } catch (e) {}
  }

  function mergeRichPresenceMap(targetMap, incomingMap) {
    if (!incomingMap || typeof incomingMap !== 'object') return false;
    let rpChanged = false;
    Object.keys(incomingMap).forEach(rpKey => {
      const normKey = String(rpKey).toLowerCase().trim();
      if (!normKey) return;
      const incoming = incomingMap[rpKey];
      if (!incoming || typeof incoming !== 'object') return;
      const existing = targetMap[normKey];
      const incTs = incoming.updatedAt || incoming.startedAt || 0;
      const extTs = (existing && (existing.updatedAt || existing.startedAt)) || 0;
      const contentDiffers = !existing
        || existing.game !== incoming.game
        || existing.details !== incoming.details
        || Boolean(existing.isPlaying) !== Boolean(incoming.isPlaying)
        || (existing.status || 'online') !== (incoming.status || 'online')
        || (existing.cover || '') !== (incoming.cover || '')
        || String(existing.zoneId || '') !== String(incoming.zoneId || '');
      if (!existing || incTs >= extTs || contentDiffers) {
        targetMap[normKey] = {
          ...(existing || {}),
          ...incoming,
          updatedAt: Math.max(incTs, extTs, Date.now())
        };
        if (contentDiffers) rpChanged = true;
      }
    });
    return rpChanged;
  }

  function applyCloudState(stateMessages) {
    if (!stateMessages || stateMessages.length === 0) return false;
    const latest = stateMessages[stateMessages.length - 1];
    const isNewLatest = Boolean(latest && latest.msgId && latest.msgId !== LAST_APPLIED_STATE_ID);

    let changed = false;
    const mergedRp = { ...(RICH_PRESENCE || {}) };
    let rpChanged = false;

    // Scan recent state snapshots so rich presence updates from any account are merged live without reloading
    const recentSlice = stateMessages.slice(-25);
    recentSlice.forEach(msg => {
      if (!msg || !msg.message) return;
      try {
        const parsed = JSON.parse(msg.message);
        if (parsed.richPresence && typeof parsed.richPresence === 'object') {
          if (mergeRichPresenceMap(mergedRp, parsed.richPresence)) {
            rpChanged = true;
          }
        }
      } catch (e) {}
    });

    if (rpChanged) {
      RICH_PRESENCE = mergedRp;
      try { localStorage.setItem('blurple_rp_v1', JSON.stringify(RICH_PRESENCE)); } catch (e) {}
      changed = true;
    }

    if (!isNewLatest && !rpChanged) return false;

    if (latest && latest.msgId) {
      LAST_APPLIED_STATE_ID = latest.msgId;
    }

    try {
      const parsed = JSON.parse(latest.message);

      if (Array.isArray(parsed.deletedGroups)) {
        const mergedDelGroups = new Set([...(DELETED_GROUPS || []), ...parsed.deletedGroups]);
        DELETED_GROUPS = Array.from(mergedDelGroups);
        GROUP_CHATS = (GROUP_CHATS || []).filter(g => g && !DELETED_GROUPS.includes(g.id));
        changed = true;
      }

      // Firebase is the single source of truth for accounts.
      // Do not merge stale localStorage profiles over cloud data.
      if (parsed.profiles && typeof parsed.profiles === 'object') {
        const nextProfiles = {};
        Object.keys(parsed.profiles).forEach(k => {
          const cloudProf = parsed.profiles[k] || {};
          if (!cloudProf.name) return;
          const isLuke = isOwnerName(cloudProf.name);
          nextProfiles[k] = {
            name: cloudProf.name,
            color: cloudProf.color || "#5865f2",
            pfp: cloudProf.pfp || null,
            pfpCrop: cloudProf.pfpCrop || null,
            banner: cloudProf.banner || DEFAULT_BANNER,
            badge: isLuke ? "OWNER" : (cloudProf.badge || ""),
            passSalt: cloudProf.passSalt || "",
            passHash: cloudProf.passHash || ""
          };
        });
        PROFILES = nextProfiles;
        changed = true;
      }
      if (Array.isArray(parsed.groups)) {
        const delSet = new Set(DELETED_GROUPS || []);
        GROUP_CHATS = parsed.groups.filter(g => g && g.id && !delSet.has(g.id));
        if (activeGroupChat) {
          const updatedActive = GROUP_CHATS.find(g => g.id === activeGroupChat.id);
          const stillInGroup = updatedActive && Array.isArray(updatedActive.members) && currentProfile
            && updatedActive.members.some(m => m.toLowerCase().trim() === currentProfile.name.toLowerCase().trim());
          if (!stillInGroup) {
            activeGroupChat = null;
            if (currentMode === "group") {
              setTimeout(() => openFriendsHome(), 0);
            }
          } else {
            activeGroupChat = updatedActive;
          }
        }
        changed = true;
      }
      if (Array.isArray(parsed.members)) {
        // Replace member list from cloud (Firebase owns membership)
        const cloudMembers = [];
        parsed.members.forEach(cloudM => {
          if (!cloudM || !cloudM.name) return;
          const isLuke = isOwnerName(cloudM.name);
          cloudMembers.push({
            name: cloudM.name,
            color: cloudM.color || "#5865f2",
            status: cloudM.status || "online",
            activity: isLuke ? "Owner" : (cloudM.activity || "Member"),
            pfp: cloudM.pfp || null,
            banner: cloudM.banner || DEFAULT_BANNER,
            badge: isLuke ? "OWNER" : (cloudM.badge || "")
          });
        });
        // Ensure every cloud profile also appears in members
        Object.values(PROFILES).forEach(prof => {
          if (!prof || !prof.name) return;
          const exists = cloudMembers.some(m => m.name.toLowerCase().trim() === prof.name.toLowerCase().trim());
          if (!exists) {
            cloudMembers.push({
              name: prof.name,
              color: prof.color || "#5865f2",
              status: "online",
              activity: isOwnerName(prof.name) ? "Owner" : (prof.badge === "ADMIN" ? "Admin" : (prof.badge === "MOD" ? "Moderator" : "Member")),
              pfp: prof.pfp || null,
              banner: prof.banner || DEFAULT_BANNER,
              badge: isOwnerName(prof.name) ? "OWNER" : (prof.badge || "")
            });
          }
        });
        OTHER_MEMBERS = cloudMembers;
        changed = true;
      } else if (PROFILES && typeof PROFILES === 'object') {
        // Rebuild members from profiles if members array missing
        const rebuilt = [];
        Object.values(PROFILES).forEach(prof => {
          if (!prof || !prof.name) return;
          rebuilt.push({
            name: prof.name,
            color: prof.color || "#5865f2",
            status: "online",
            activity: isOwnerName(prof.name) ? "Owner" : (prof.badge === "ADMIN" ? "Admin" : (prof.badge === "MOD" ? "Moderator" : "Member")),
            pfp: prof.pfp || null,
            banner: prof.banner || DEFAULT_BANNER,
            badge: isOwnerName(prof.name) ? "OWNER" : (prof.badge || "")
          });
        });
        if (rebuilt.length) {
          OTHER_MEMBERS = rebuilt;
          changed = true;
        }
      }
      if (parsed.reactions) {
        MESSAGE_REACTIONS = { ...MESSAGE_REACTIONS, ...parsed.reactions };
        changed = true;
      }
      if (parsed.pins) {
        PINNED_MESSAGES = { ...PINNED_MESSAGES, ...parsed.pins };
        changed = true;
      }
      if (Array.isArray(parsed.deleted)) {
        const mergedDel = new Set([...DELETED_MESSAGES, ...parsed.deleted]);
        DELETED_MESSAGES = Array.from(mergedDel);
        changed = true;
      }
      if (parsed.highScores) {
        GAME_HIGH_SCORES = { ...GAME_HIGH_SCORES, ...parsed.highScores };
        changed = true;
      }
      if (parsed.timeouts && typeof parsed.timeouts === 'object') {
        USER_TIMEOUTS = parsed.timeouts;
        changed = true;
      }
      if (Array.isArray(parsed.bans)) {
        BANNED_USERS = parsed.bans.filter(b => !isOwnerName(b));
        changed = true;
      }
      if (parsed.settings && typeof parsed.settings === 'object') {
        SERVER_SETTINGS = { ...SERVER_SETTINGS, ...parsed.settings };
        changed = true;
      }

      if (changed) {
        normalizeProfilesAndMembers();
        if (currentProfileKey && PROFILES[currentProfileKey]) {
          currentProfile = { ...PROFILES[currentProfileKey] };
        }
        saveStorageLocal();
        return true;
      }
    } catch (e) {}
    return rpChanged;
  }

  function getProfileByName(name) {
    if (!name) return null;
    const key = name.toLowerCase().trim();
    if (key === "rhombus") return RHOMBUS_PROFILE;
    if (PROFILES[key]) return PROFILES[key];
    return Object.values(PROFILES).find(p => p.name.toLowerCase().trim() === key) || null;
  }

  function getMemberByName(name) {
    if (!name) return null;
    const key = name.toLowerCase().trim();
    return OTHER_MEMBERS.find(m => m.name.toLowerCase().trim() === key) || null;
  }

  function canModerate() {
    if (!currentProfile) return false;
    return isAdminOrOwnerName(currentProfile.name);
  }

  async function ownerSetRole(targetName, newRole) {
    if (!isCurrentUserOwner()) return showToast('Only Luke (Owner) can change roles.', true);
    if (isOwnerName(targetName)) return showToast('Luke is permanently the Owner.', true);

    const key = targetName.toLowerCase().trim();
    const m = OTHER_MEMBERS.find(x => x.name.toLowerCase().trim() === key);
    const normalized = (newRole || "Member").trim();
    let badge = "";
    if (normalized === "Admin") badge = "ADMIN";
    else if (normalized === "Moderator") badge = "MOD";

    if (m) {
      m.activity = normalized;
      m.badge = badge;
    }
    const prof = getProfileByName(targetName);
    if (prof) {
      prof.badge = badge;
    }
    await syncGlobalStateToCloud();
    renderMembers();
    renderSidebar();
    showToast(`${targetName} is now ${normalized}`);
  }

  async function ownerSendAnnouncement() {
    if (!isCurrentUserOwner()) return showToast('Only Luke can send announcements.', true);
    const text = prompt("Announcement message:");
    if (!text || !text.trim()) return;
    const msgId = "announce_" + Date.now();
    try {
      await fbPut(`messages/announcements/${msgId}`, {
        channel: "announcements",
        username: "System",
        message: "📢 **ANNOUNCEMENT**\n" + text.trim(),
        msgId,
        timestamp: new Date().toISOString(),
        isAnnouncement: true
      });
      showToast("Announcement sent");
      if (currentChannel === "announcements") syncAllMessages(true);
    } catch (e) {
      showToast("Failed to send announcement", true);
    }
  }

  async function ownerWipeUserMessages(targetName) {
    if (!isCurrentUserOwner()) return showToast('Only Luke can wipe messages.', true);
    if (!confirm(`Delete all of ${targetName}'s messages in #${currentChannel}?`)) return;
    try {
      const root = await fbGet(`messages/${currentChannel}`);
      if (!root) return showToast("No messages found");
      const deletions = [];
      Object.entries(root).forEach(([id, msg]) => {
        if (msg && msg.username === targetName) {
          deletions.push(fbPut(`messages/${currentChannel}/${id}`, null));
        }
      });
      await Promise.all(deletions);
      showToast(`Wiped ${targetName}'s messages in #${currentChannel}`);
      window._lastRenderedChatSig = '';
      syncAllMessages(true);
    } catch (e) {
      showToast("Failed to wipe messages", true);
    }
  }

  async function ownerTimeoutUser(targetName, durationMs) {
    if (!canModerate()) return;
    if (isOwnerName(targetName)) return showToast('Cannot timeout the Owner.', true);
    if (!isCurrentUserOwner() && isAdminOrOwnerName(targetName)) {
      return showToast('Only the Owner can timeout an Admin.', true);
    }

    const key = targetName.toLowerCase().trim();
    if (durationMs <= 0) {
      delete USER_TIMEOUTS[key];
      showToast(`Removed timeout for ${targetName}`);
    } else {
      USER_TIMEOUTS[key] = Date.now() + durationMs;
      showToast(`Timed out ${targetName} for ${formatRemainingTime(durationMs)}`);
    }
    await syncGlobalStateToCloud();
    renderMembers();
  }

  async function ownerToggleBanUser(targetName) {
    if (!isCurrentUserOwner()) return showToast('Only Luke (Owner) can ban users.', true);
    if (isOwnerName(targetName)) return showToast('Cannot ban the Owner.', true);

    const key = targetName.toLowerCase().trim();
    const idx = BANNED_USERS.indexOf(key);
    if (idx === -1) {
      BANNED_USERS.push(key);
      showToast(`Banned ${targetName}`);
    } else {
      BANNED_USERS.splice(idx, 1);
      showToast(`Unbanned ${targetName}`);
    }
    await syncGlobalStateToCloud();
    renderMembers();
  }

  async function ownerRemoveUser(targetName) {
    if (!isCurrentUserOwner()) return showToast('Only Luke (Owner) can remove members.', true);
    if (isOwnerName(targetName)) return showToast('Cannot remove the Owner.', true);

    const key = targetName.toLowerCase().trim();
    OTHER_MEMBERS = OTHER_MEMBERS.filter(m => m.name.toLowerCase().trim() !== key);
    delete PROFILES[key];
    delete USER_TIMEOUTS[key];
    BANNED_USERS = BANNED_USERS.filter(b => b !== key);
    await syncGlobalStateToCloud();
    renderMembers();
    renderSidebar();
    renderLoginProfiles();
    showToast(`Removed ${targetName} from server`);
  }

  async function ownerClearChannel(channelId) {
    if (!isCurrentUserOwner()) return showToast('Only Luke (Owner) can wipe channels.', true);
    await fbPut(`messages/${channelId}`, null);
    window._lastRenderedChatSig = '';
    await syncAllMessages(true);
    showToast(`Cleared all messages in #${channelId}`);
  }

  async function ownerToggleLockdown() {
    if (!isCurrentUserOwner()) return showToast('Only Luke (Owner) can toggle lockdown.', true);
    SERVER_SETTINGS.lockdown = !SERVER_SETTINGS.lockdown;
    await syncGlobalStateToCloud();
    checkAnnouncementsInputState();
    showToast(SERVER_SETTINGS.lockdown ? 'Server Lockdown ENABLED' : 'Server Lockdown DISABLED');
  }

  async function ownerResetAllAccountsKeepLuke() {
    if (!isCurrentUserOwner()) return showToast('Only Luke can reset accounts.', true);
    if (!confirm('This will DELETE every account except Luke from Firebase + local cache.\n\nEveryone else must re-register.\n\nContinue?')) return;
    if (!confirm('Final confirm: wipe all non-Luke accounts?')) return;

    // Prefer the live Luke profile if currently logged in as Luke
    let lukeProfile = null;
    if (currentProfile && isOwnerName(currentProfile.name)) {
      lukeProfile = { ...currentProfile };
    } else {
      const existingLuke = Object.values(PROFILES).find(p => p && isOwnerName(p.name));
      if (existingLuke) lukeProfile = { ...existingLuke };
    }

    if (!lukeProfile) {
      lukeProfile = {
        name: "Luke",
        color: "#eb459e",
        pfp: "https://media1.tenor.com/m/j2fmQEhbHxkAAAAC/jjk.gif",
        pfpCrop: null,
        banner: "https://media1.tenor.com/m/bRzHXulduGkAAAAC/astralbanner-pink.gif",
        badge: "OWNER",
        passSalt: "",
        passHash: ""
      };
    } else {
      lukeProfile.name = "Luke";
      lukeProfile.badge = "OWNER";
    }

    // Wipe accounts
    PROFILES = { luke: lukeProfile };
    OTHER_MEMBERS = [{
      name: "Luke",
      color: lukeProfile.color || "#eb459e",
      status: "online",
      activity: "Owner",
      pfp: lukeProfile.pfp || null,
      banner: lukeProfile.banner || DEFAULT_BANNER,
      badge: "OWNER"
    }];
    FRIENDS_LIST = [];
    USER_TIMEOUTS = {};
    BANNED_USERS = [];
    GROUP_CHATS = [];
    DELETED_GROUPS = [];

    // Clear local caches so old Sheets-era accounts cannot come back
    try {
      [
        'blurple_profiles_v5',
        'blurple_members_v5',
        'blurple_friends_v5',
        'blurple_timeouts_v1',
        'blurple_bans_v1',
        'blurple_groups_v5',
        'blurple_deleted_groups_v5'
      ].forEach(k => localStorage.removeItem(k));
    } catch (e) {}

    currentProfileKey = "luke";
    currentProfile = { ...lukeProfile };

    saveStorageLocal();
    await syncGlobalStateToCloud();
    renderLoginProfiles();
    renderMembers();
    renderSidebar();
    renderOwnerHeaderButton();
    openOwnerConsoleModal();
    showToast('All accounts reset. Only Luke remains.');
  }

  function openOwnerConsoleModal() {
    if (!isCurrentUserOwner()) return showToast('Only Luke can open the Owner Console.', true);
    const listEl = document.getElementById('ownerMemberManagementList');
    const lockBtn = document.getElementById('ownerToggleLockdownBtn');
    const clearBtn = document.getElementById('ownerClearCurrentChannelBtn');
    if (lockBtn) {
      lockBtn.textContent = SERVER_SETTINGS.lockdown ? 'Disable Server Lockdown' : 'Enable Server Lockdown';
    }
    if (clearBtn) {
      clearBtn.textContent = `Clear #${currentChannel}`;
    }
    if (listEl) {
      const targets = OTHER_MEMBERS.filter(m => !isOwnerName(m.name));
      if (!targets.length) {
        listEl.innerHTML = `<div style="font-size:13px;color:#949ba4;padding:8px;">No other members in server yet.</div>`;
      } else {
        listEl.innerHTML = targets.map(m => {
          const role = m.activity || "Member";
          const tRem = getActiveTimeoutMs(m.name);
          const banned = isUserBanned(m.name);
          return `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px;border-radius:6px;background:#2b2d31;flex-wrap:wrap;">
              <div style="min-width:0;">
                <div style="font-weight:700;color:#ffffff;font-size:13px;">${escapeHtml(m.name)} <span style="font-size:11px;color:#949ba4;">(${escapeHtml(role)})</span></div>
                <div style="font-size:11px;color:${banned ? '#ed4245' : (tRem > 0 ? '#f0b232' : '#949ba4')};">
                  ${banned ? 'Banned' : (tRem > 0 ? 'Timed out: ' + formatRemainingTime(tRem) : 'Active')}
                </div>
              </div>
              <div style="display:flex;gap:4px;flex-wrap:wrap;">
                <button type="button" class="gn-player-btn" data-oc-admin="${escapeHtml(m.name)}">Admin</button>
                <button type="button" class="gn-player-btn" data-oc-mod="${escapeHtml(m.name)}">Mod</button>
                <button type="button" class="gn-player-btn" data-oc-member="${escapeHtml(m.name)}">Member</button>
                <button type="button" class="gn-player-btn" data-oc-to5="${escapeHtml(m.name)}">${tRem > 0 ? 'Untimeout' : '5m TO'}</button>
                <button type="button" class="gn-player-btn" data-oc-to60="${escapeHtml(m.name)}">1h TO</button>
                <button type="button" class="gn-player-btn close" data-oc-ban="${escapeHtml(m.name)}">${banned ? 'Unban' : 'Ban'}</button>
                <button type="button" class="gn-player-btn close" data-oc-kick="${escapeHtml(m.name)}">Kick</button>
                <button type="button" class="gn-player-btn close" data-oc-wipe="${escapeHtml(m.name)}">Wipe Msgs</button>
              </div>
            </div>
          `;
        }).join('');

        listEl.querySelectorAll('[data-oc-admin]').forEach(btn => {
          btn.addEventListener('click', async () => {
            await ownerSetRole(btn.dataset.ocAdmin, "Admin");
            openOwnerConsoleModal();
          });
        });
        listEl.querySelectorAll('[data-oc-mod]').forEach(btn => {
          btn.addEventListener('click', async () => {
            await ownerSetRole(btn.dataset.ocMod, "Moderator");
            openOwnerConsoleModal();
          });
        });
        listEl.querySelectorAll('[data-oc-member]').forEach(btn => {
          btn.addEventListener('click', async () => {
            await ownerSetRole(btn.dataset.ocMember, "Member");
            openOwnerConsoleModal();
          });
        });
        listEl.querySelectorAll('[data-oc-to5]').forEach(btn => {
          btn.addEventListener('click', async () => {
            const name = btn.dataset.ocTo5;
            const rem = getActiveTimeoutMs(name);
            await ownerTimeoutUser(name, rem > 0 ? 0 : 5 * 60 * 1000);
            openOwnerConsoleModal();
          });
        });
        listEl.querySelectorAll('[data-oc-to60]').forEach(btn => {
          btn.addEventListener('click', async () => {
            await ownerTimeoutUser(btn.dataset.ocTo60, 60 * 60 * 1000);
            openOwnerConsoleModal();
          });
        });
        listEl.querySelectorAll('[data-oc-ban]').forEach(btn => {
          btn.addEventListener('click', async () => {
            await ownerToggleBanUser(btn.dataset.ocBan);
            openOwnerConsoleModal();
          });
        });
        listEl.querySelectorAll('[data-oc-kick]').forEach(btn => {
          btn.addEventListener('click', async () => {
            await ownerRemoveUser(btn.dataset.ocKick);
            openOwnerConsoleModal();
          });
        });
        listEl.querySelectorAll('[data-oc-wipe]').forEach(btn => {
          btn.addEventListener('click', async () => {
            await ownerWipeUserMessages(btn.dataset.ocWipe);
            openOwnerConsoleModal();
          });
        });
      }
    }
    document.getElementById('ownerConsoleModal').classList.remove('hidden');
  }

  function renderOwnerHeaderButton() {
    const existing = document.getElementById('ownerConsoleHeaderBtn');
    if (existing) existing.remove();
    if (!isCurrentUserOwner()) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'ownerConsoleHeaderBtn';
    btn.className = 'fullscreen-btn';
    btn.style.cssText = 'margin-left:0;margin-right:8px;background:#f0b232;color:#111214;border-color:#f0b232;';
    btn.textContent = 'Owner Console';
    btn.addEventListener('click', openOwnerConsoleModal);
    fullscreenBtn.parentNode.insertBefore(btn, fullscreenBtn);
  }

  function getDmChannelId(nameA, nameB) {
    const pair = [nameA.toLowerCase().trim(), nameB.toLowerCase().trim()].sort();
    return `dm_${pair[0]}_${pair[1]}`;
  }

  let activeGroupChat = null;

  function getUserGroupChats() {
    if (!currentProfile) return [];
    const me = currentProfile.name.toLowerCase().trim();
    return GROUP_CHATS.filter(g => Array.isArray(g.members) && g.members.some(m => m.toLowerCase().trim() === me));
  }

  function canDeleteGroup(groupObj) {
    if (!groupObj || !currentProfile) return false;
    const isCreator = groupObj.createdBy && groupObj.createdBy.toLowerCase().trim() === currentProfile.name.toLowerCase().trim();
    return Boolean(isCreator || canModerate());
  }

  function renderGroupHeaderActions(groupObj) {
    removeGroupHeaderActions();
    if (!groupObj || !currentProfile) return;
    const actionsWrap = document.createElement('div');
    actionsWrap.id = 'groupHeaderActions';
    actionsWrap.style.cssText = 'display:flex;align-items:center;gap:6px;margin-right:8px;';

    const leaveBtn = document.createElement('button');
    leaveBtn.type = 'button';
    leaveBtn.className = 'gn-player-btn';
    leaveBtn.textContent = 'Leave Group';
    leaveBtn.addEventListener('click', () => leaveGroupChat(groupObj.id));
    actionsWrap.appendChild(leaveBtn);

    if (canDeleteGroup(groupObj)) {
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'gn-player-btn close';
      delBtn.textContent = 'Delete Group';
      delBtn.addEventListener('click', () => deleteGroupChat(groupObj.id));
      actionsWrap.appendChild(delBtn);
    }

    fullscreenBtn.parentNode.insertBefore(actionsWrap, fullscreenBtn);
  }

  function removeGroupHeaderActions() {
    const existing = document.getElementById('groupHeaderActions');
    if (existing) existing.remove();
  }

  async function leaveGroupChat(groupId) {
    if (!currentProfile || !groupId) return;
    const grp = GROUP_CHATS.find(g => g.id === groupId);
    if (!grp) return;
    const meLower = currentProfile.name.toLowerCase().trim();
    grp.members = (grp.members || []).filter(m => m.toLowerCase().trim() !== meLower);
    if (grp.members.length === 0) {
      GROUP_CHATS = GROUP_CHATS.filter(g => g.id !== groupId);
      if (!DELETED_GROUPS.includes(groupId)) DELETED_GROUPS.push(groupId);
    }
    delete UNREAD_COUNTS[groupId];
    if (activeGroupChat && activeGroupChat.id === groupId) {
      activeGroupChat = null;
    }
    await syncGlobalStateToCloud();
    showToast(`Left "${grp.name}"`);
    openFriendsHome();
  }

  async function deleteGroupChat(groupId) {
    if (!currentProfile || !groupId) return;
    const grp = GROUP_CHATS.find(g => g.id === groupId);
    if (!grp) return;
    if (!canDeleteGroup(grp)) {
      showToast('Only the group creator, an Admin, or Owner can delete this group', true);
      return;
    }
    GROUP_CHATS = GROUP_CHATS.filter(g => g.id !== groupId);
    if (!DELETED_GROUPS.includes(groupId)) {
      DELETED_GROUPS.push(groupId);
    }
    delete UNREAD_COUNTS[groupId];
    if (activeGroupChat && activeGroupChat.id === groupId) {
      activeGroupChat = null;
    }
    await syncGlobalStateToCloud();
    showToast(`Deleted group "${grp.name}"`);
    openFriendsHome();
  }

  function openGroupChat(groupObj) {
    if (!groupObj) return;
    currentMode = "group";
    activeGroupChat = groupObj;
    activeDmUser = null;
    currentChannel = groupObj.id;
    UNREAD_COUNTS[currentChannel] = 0;
    homeBtn.classList.add('active');
    homeBtnWrap.classList.add('active');
    serverBtn.classList.remove('active');
    serverBtnWrap.classList.remove('active');
    membersPanel.style.display = 'none';
    inputArea.style.display = 'block';
    channelNameEl.textContent = `${groupObj.name} (${(groupObj.members || []).length})`;
    headerIcon.innerHTML = ICONS.friends;
    renderGroupHeaderActions(groupObj);
    input.placeholder = `Message ${groupObj.name}`;
    updateGlobalBadges();
    renderSidebar();
    checkAnnouncementsInputState();
    syncChattingPresenceIfNotPlaying(true);
    syncAllMessages(true);
  }

  function openCreateGroupModal() {
    if (!currentProfile) return;
    const nameInput = document.getElementById('groupChatNameInput');
    const checklist = document.getElementById('groupMemberChecklist');
    if (nameInput) nameInput.value = '';
    if (checklist) {
      const candidates = OTHER_MEMBERS.filter(m => m.name.toLowerCase() !== currentProfile.name.toLowerCase());
      if (candidates.length === 0) {
        checklist.innerHTML = `<div style="font-size:13px;color:#949ba4;padding:8px;">No other members yet. Register or add another user first!</div>`;
      } else {
        checklist.innerHTML = candidates.map(m => `
          <label style="display:flex;align-items:center;gap:10px;padding:6px 8px;border-radius:6px;cursor:pointer;background:#2b2d31;">
            <input type="checkbox" class="group-member-cb" value="${escapeHtml(m.name)}" style="width:auto;">
            <span style="font-weight:600;color:#ffffff;font-size:14px;">${escapeHtml(m.name)}</span>
            <span style="margin-left:auto;font-size:11px;color:#949ba4;">${escapeHtml(m.activity || 'Member')}</span>
          </label>
        `).join('');
      }
    }
    document.getElementById('groupChatModal').classList.remove('hidden');
    if (nameInput) nameInput.focus();
  }

  document.getElementById('closeGroupModalBtn').addEventListener('click', () => {
    document.getElementById('groupChatModal').classList.add('hidden');
  });

  document.getElementById('confirmCreateGroupBtn').addEventListener('click', async () => {
    if (!currentProfile) return;
    const nameInput = document.getElementById('groupChatNameInput');
    const rawName = (nameInput ? nameInput.value : '').trim();
    const checked = Array.from(document.querySelectorAll('.group-member-cb:checked')).map(cb => cb.value);
    const members = Array.from(new Set([currentProfile.name, ...checked]));
    if (members.length < 2) {
      showToast('Select at least 1 other member for a group chat', true);
      return;
    }
    const groupName = rawName || members.slice(0, 3).join(', ');
    const newGroup = {
      id: 'grp_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      name: groupName,
      createdBy: currentProfile.name,
      members
    };
    GROUP_CHATS.push(newGroup);
    await syncGlobalStateToCloud();
    document.getElementById('groupChatModal').classList.add('hidden');
    showToast(`Created group "${groupName}"`);
    openGroupChat(newGroup);
  });

  let currentProfileKey = null;
  let currentProfile = null;
  let pendingLoginKey = null;
  let currentMode = "server";
  let currentChannel = "announcements";
  let activeDmUser = null;
  let lastMessageCount = 0;
  let hoverTimeout = null;
  let inVoiceChannel = false;
  let isMuted = false;
  let isDeafened = false;
  let activeReactionMsgId = null;

  // DOM Elements
  const loginScreen = document.getElementById('loginScreen');
  const loginProfileList = document.getElementById('loginProfileList');
  const passwordModal = document.getElementById('passwordModal');
  const passwordPromptUser = document.getElementById('passwordPromptUser');
  const profilePasswordInput = document.getElementById('profilePasswordInput');
  const submitPasswordBtn = document.getElementById('submitPasswordBtn');
  const cancelPasswordBtn = document.getElementById('cancelPasswordBtn');

  const sidebar = document.getElementById('sidebar');
  const messagesEl = document.getElementById('messages');
  const inputArea = document.getElementById('inputArea');
  const input = document.getElementById('messageInput');
  const channelNameEl = document.getElementById('channelName');
  const headerIcon = document.getElementById('headerIcon');
  const toast = document.getElementById('toast');
  const fileInput = document.getElementById('fileInput');
  const avatarFileInput = document.getElementById('avatarFileInput');
  const bannerFileInput = document.getElementById('bannerFileInput');
  const uploadAvatarFileBtn = document.getElementById('uploadAvatarFileBtn');
  const uploadBannerFileBtn = document.getElementById('uploadBannerFileBtn');
  const plusBtn = document.getElementById('plusBtn');
  const plusMenu = document.getElementById('plusMenu');
  const membersList = document.getElementById('membersList');
  const membersHeader = document.getElementById('membersHeader');
  const membersPanel = document.getElementById('membersPanel');
  const homeBtn = document.getElementById('homeBtn');
  const homeBtnWrap = document.getElementById('homeBtnWrap');
  const homeUnreadBadge = document.getElementById('homeUnreadBadge');
  const serverBtn = document.getElementById('serverBtn');
  const serverBtnWrap = document.getElementById('serverBtnWrap');
  const serverUnreadBadge = document.getElementById('serverUnreadBadge');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const typingIndicator = document.getElementById('typingIndicator');
  const typingUser = document.getElementById('typingUser');
  const emojiPicker = document.getElementById('emojiPicker');

  const profileModal = document.getElementById('profileModal');
  const editNameInput = document.getElementById('editNameInput');
  const editAvatarInput = document.getElementById('editAvatarInput');
  const editBannerInput = document.getElementById('editBannerInput');
  const editBadgeTextInput = document.getElementById('editBadgeTextInput');
  const editColorInput = document.getElementById('editColorInput');
  const saveProfileBtn = document.getElementById('saveProfileBtn');
  const closeProfileModal = document.getElementById('closeProfileModal');

  const profileHoverCard = document.getElementById('profileHoverCard');
  const hoverCardBanner = document.getElementById('hoverCardBanner');
  const hoverCardAvatarWrap = document.getElementById('hoverCardAvatarWrap');
  const hoverCardName = document.getElementById('hoverCardName');
  const hoverCardRole = document.getElementById('hoverCardRole');
  const hoverCardActions = document.getElementById('hoverCardActions');

  headerIcon.innerHTML = ICONS.hash;

  function renderLoginProfiles() {
    loginProfileList.innerHTML = '';
    const keys = Object.keys(PROFILES);
    if (keys.length === 0) {
      loginProfileList.innerHTML = `<div style="font-size:12px;color:#949ba4;padding:10px;text-align:center;">No accounts yet — create the first account above!</div>`;
      return;
    }
    keys.forEach(key => {
      const p = PROFILES[key];
      const div = document.createElement('div');
      div.className = 'profile-option';
      div.dataset.profile = key;

      const pfpUrl = p.pfp;
      const avatarHtml = (pfpUrl && pfpUrl.trim() !== "")
        ? `<img src="${pfpUrl}" referrerpolicy="no-referrer" onerror="this.onerror=null;this.parentNode.innerHTML='<div class=\'avatar-fallback\' style=\'background:${p.color}\'>${escapeHtml(p.name[0])}</div>';">`
        : `<div class="avatar-fallback" style="background:${p.color}">${escapeHtml(p.name[0])}</div>`;

      const hasPass = Boolean(p.passHash && p.passHash.trim() !== "");
      div.innerHTML = `${avatarHtml}<div class="name">${escapeHtml(p.name)} ${hasPass ? '<span style="font-size:11px;color:#949ba4;margin-left:6px;">🔒 Private</span>' : ''}</div>`;

      div.addEventListener('click', () => {
        if (hasPass) promptPassword(key);
        else loginAs(key);
      });
      loginProfileList.appendChild(div);
    });
  }
  renderLoginProfiles();

  (async function prefetchCloudStateOnBoot() {
    try {
      const stateRoot = await fbGet('state');
      const stateMsgs = flattenFirebaseStateSnapshots(stateRoot);
      // Always try to apply cloud accounts — Firebase is authoritative
      if (stateMsgs && stateMsgs.length) {
        applyCloudState(stateMsgs);
        saveStorageLocal(); // cache cloud accounts locally for next boot
        renderLoginProfiles();
        if (Object.keys(PROFILES).length > 0) setAuthMode('login');
      }
    } catch (e) {
      // Offline / Firebase unavailable — fall back to local cache only
      console.warn('Cloud account prefetch failed, using local cache', e);
    } finally {
      window.__blurplePrefetchDone = true;
      if (window.__blurpleBootCheck) window.__blurpleBootCheck();
    }
  })();


  let authMode = 'login';
  const tabLoginBtn = document.getElementById('tabLoginBtn');
  const tabRegisterBtn = document.getElementById('tabRegisterBtn');
  const authTitle = document.getElementById('authTitle');
  const authSubtitle = document.getElementById('authSubtitle');
  const authUsernameInput = document.getElementById('authUsernameInput');
  const authPasswordInput = document.getElementById('authPasswordInput');
  const authConfirmGroup = document.getElementById('authConfirmGroup');
  const authConfirmInput = document.getElementById('authConfirmInput');
  const authSubmitBtn = document.getElementById('authSubmitBtn');

  function setAuthMode(mode) {
    authMode = mode;
    if (mode === 'login') {
      tabLoginBtn.className = 'btn-primary';
      tabRegisterBtn.className = 'btn-secondary';
      authTitle.textContent = 'Welcome to Blurple';
      authSubtitle.textContent = 'Sign in with your username & password across any HTML file';
      authConfirmGroup.style.display = 'none';
      authSubmitBtn.textContent = 'Sign In';
    } else {
      tabRegisterBtn.className = 'btn-primary';
      tabLoginBtn.className = 'btn-secondary';
      authTitle.textContent = 'Create Account';
      authSubtitle.textContent = 'Your account syncs across all Whiffy / Blurple HTML files';
      authConfirmGroup.style.display = 'block';
      authSubmitBtn.textContent = 'Create Account & Sign In';
    }
  }

  tabLoginBtn.addEventListener('click', () => setAuthMode('login'));
  tabRegisterBtn.addEventListener('click', () => setAuthMode('register'));
  if (Object.keys(PROFILES).length === 0) setAuthMode('register');

  async function handleAuthSubmit() {
    const rawUser = authUsernameInput.value.trim();
    const rawPass = authPasswordInput.value;
    if (!rawUser) {
      showToast('Please enter a username', true);
      return;
    }
    const key = rawUser.toLowerCase();

    if (authMode === 'register') {
      if (rawPass.length < 4) {
        showToast('Password must be at least 4 characters', true);
        return;
      }
      if (rawPass !== authConfirmInput.value) {
        showToast('Passwords do not match', true);
        return;
      }
      if (PROFILES[key]) {
        showToast('Username already exists — switch to Sign In', true);
        return;
      }
      const salt = generateSaltHex(16);
      const hash = await deriveSaltedPasswordHash(rawPass, salt);
      const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
      if (isUserBanned(rawUser)) {
        showToast('This username is banned from the server.', true);
        return;
      }
      const isLukeOwner = isOwnerName(rawUser);
      PROFILES[key] = {
        name: rawUser,
        color: randomColor,
        pfp: null,
        banner: DEFAULT_BANNER,
        badge: isLukeOwner ? "OWNER" : "",
        passSalt: salt,
        passHash: hash
      };
      const newMemberObj = {
        name: rawUser,
        color: randomColor,
        status: "online",
        activity: isLukeOwner ? "Owner" : "Member",
        pfp: null,
        banner: DEFAULT_BANNER,
        badge: isLukeOwner ? "OWNER" : ""
      };
      const existingMemIdx = OTHER_MEMBERS.findIndex(m => m.name.toLowerCase() === key);
      if (existingMemIdx === -1) {
        OTHER_MEMBERS.push(newMemberObj);
      } else {
        OTHER_MEMBERS[existingMemIdx] = { ...OTHER_MEMBERS[existingMemIdx], ...newMemberObj };
      }
      await syncGlobalStateToCloud();
      renderLoginProfiles();
      authPasswordInput.value = '';
      authConfirmInput.value = '';
      showToast('Account created & synced!');
      loginAs(key);
    } else {
      const existing = PROFILES[key] || Object.values(PROFILES).find(p => p.name.toLowerCase() === key);
      if (!existing) {
        showToast('Account not found — click Create Account', true);
        return;
      }
      const resolvedKey = Object.keys(PROFILES).find(k => PROFILES[k] === existing) || key;
      const requiresPass = Boolean(existing.passHash && existing.passHash.trim() !== "");
      if (requiresPass) {
        if (!rawPass) {
          showToast('Please enter your password', true);
          return;
        }
        const ok = await verifyProfilePassword(existing, rawPass);
        if (!ok) {
          showToast('Incorrect username or password', true);
          return;
        }
      }
      authPasswordInput.value = '';
      loginAs(resolvedKey);
    }
  }

  authSubmitBtn.addEventListener('click', handleAuthSubmit);
  authPasswordInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleAuthSubmit(); });
  authConfirmInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleAuthSubmit(); });

  function promptPassword(key) {
    pendingLoginKey = key;
    const p = PROFILES[key];
    passwordPromptUser.textContent = `Enter password for ${p.name}`;
    profilePasswordInput.value = '';
    passwordModal.classList.remove('hidden');
    profilePasswordInput.focus();
  }

  cancelPasswordBtn.addEventListener('click', () => {
    passwordModal.classList.add('hidden');
    pendingLoginKey = null;
  });

  submitPasswordBtn.addEventListener('click', verifyAndLogin);
  profilePasswordInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') verifyAndLogin();
  });

  function generateSaltHex(bytesLen = 16) {
    const arr = new Uint8Array(bytesLen);
    crypto.getRandomValues(arr);
    return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  async function hashPasswordSha256(plainText) {
    const encoder = new TextEncoder();
    const data = encoder.encode(plainText);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  async function deriveSaltedPasswordHash(plainText, saltHex) {
    const encoder = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
      'raw',
      encoder.encode(plainText),
      { name: 'PBKDF2' },
      false,
      ['deriveBits']
    );
    const bits = await crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt: encoder.encode(saltHex),
        iterations: 100000,
        hash: 'SHA-256'
      },
      keyMaterial,
      256
    );
    return Array.from(new Uint8Array(bits)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  async function verifyProfilePassword(profileObj, plainText) {
    if (!profileObj) return false;
    if (profileObj.passSalt && profileObj.passHash) {
      const derived = await deriveSaltedPasswordHash(plainText, profileObj.passSalt);
      return derived === profileObj.passHash;
    }
    if (profileObj.passHash) {
      const legacySha = await hashPasswordSha256(plainText);
      return legacySha === profileObj.passHash;
    }
    return true;
  }

  async function verifyAndLogin() {
    if (!pendingLoginKey) return;
    const p = PROFILES[pendingLoginKey];
    const entered = profilePasswordInput.value;

    if (await verifyProfilePassword(p, entered)) {
      passwordModal.classList.add('hidden');
      profilePasswordInput.value = '';
      loginAs(pendingLoginKey);
      pendingLoginKey = null;
    } else {
      profilePasswordInput.value = '';
      showToast('Incorrect password', true);
    }
  }

  function loginAs(key) {
    const candidate = PROFILES[key];
    if (!candidate) return;
    if (isUserBanned(candidate.name)) {
      showToast('This account has been banned by the Owner.', true);
      return;
    }
    currentProfileKey = key;
    currentProfile = { ...candidate };
    const mKey = currentProfile.name.toLowerCase().trim();
    const isLukeOwner = isOwnerName(currentProfile.name);
    if (isLukeOwner) {
      currentProfile.badge = "OWNER";
      PROFILES[key].badge = "OWNER";
    }
    const mIdx = OTHER_MEMBERS.findIndex(m => m.name.toLowerCase().trim() === mKey);
    const existingAct = (mIdx !== -1 && OTHER_MEMBERS[mIdx].activity) ? OTHER_MEMBERS[mIdx].activity : "Member";
    const memberEntry = {
      name: currentProfile.name,
      color: currentProfile.color || "#5865f2",
      status: "online",
      activity: isLukeOwner ? "Owner" : (existingAct === "Owner" ? "Member" : existingAct),
      pfp: currentProfile.pfp || null,
      banner: currentProfile.banner || DEFAULT_BANNER,
      badge: isLukeOwner ? "OWNER" : (currentProfile.badge || "")
    };
    let addedNew = false;
    if (mIdx === -1) {
      OTHER_MEMBERS.push(memberEntry);
      addedNew = true;
    } else {
      OTHER_MEMBERS[mIdx] = { ...OTHER_MEMBERS[mIdx], ...memberEntry };
    }
    saveStorageLocal();
    if (addedNew) {
      syncGlobalStateToCloud();
    }
    loginScreen.classList.add('hidden');
    INITIAL_SYNC_DONE = false;
    renderSidebar();
    renderMembers();
    renderOwnerHeaderButton();
    syncAllMessages(true);
    if (typeof initNotifications === "function") initNotifications();
    if (!window._shownBlurple04Toast) {
      window._shownBlurple04Toast = true;
      showToast("Blurple 0.4 is out — chats are fresh same with accounts, I made chat messages send much faster with a few new chatting features, and I made an actual working owner panel so I can finally set people as admin. Don't forget the new Links server wink wink.");
    }
  }

  function compressImageToDataUrl(file, maxWidth = 480, quality = 0.72) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let w = img.width;
          let h = img.height;
          if (w > maxWidth) {
            h = Math.round((h * maxWidth) / w);
            w = maxWidth;
          }
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function fileToRawDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function uploadImageUniversal(file, isSmall = false) {
    try {
      const formData = new FormData();
      formData.append('reqtype', 'fileupload');
      formData.append('fileToUpload', file);
      const res = await fetch('https://catbox.moe/user/api.php', { method: 'POST', body: formData });
      const text = await res.text();
      if (text && text.trim().startsWith('http')) return text.trim();
    } catch (err) {}
    const isGif = (file && file.type === 'image/gif') || (file && file.name && file.name.toLowerCase().endsWith('.gif'));
    if (isGif) {
      return await fileToRawDataUrl(file);
    }
    return await compressImageToDataUrl(file, isSmall ? 240 : 480, 0.78);
  }


  function resolveGnUrl(rawUrl) {
    if (!rawUrl) return "";
    return rawUrl.replace("{COVER_URL}", GN_COVER_URL).replace("{HTML_URL}", GN_HTML_URL);
  }

  async function fetchGnPopularity(duration) {
    try {
      if (!GN_POPULARITY[duration]) GN_POPULARITY[duration] = {};
      const res = await fetch(`https://data.jsdelivr.com/v1/stats/packages/gh/freebuisness/html@main/files?period=${duration}`);
      const data = await res.json();
      if (Array.isArray(data)) {
        data.forEach(file => {
          const m = file.name && file.name.match(/\/(\d+)\.html$/);
          if (m) GN_POPULARITY[duration][parseInt(m[1], 10)] = file.hits?.total ?? 0;
        });
      }
    } catch (e) {}
  }

  async function loadGnZones(forceReload = false) {
    if (GN_ZONES.length > 0 && !forceReload) return GN_ZONES;
    if (GN_LOADING_PROMISE && !forceReload) return GN_LOADING_PROMISE;

    GN_LOADING_PROMISE = (async () => {
      let chosenUrl = GN_ZONES_URLS[Math.floor(Math.random() * GN_ZONES_URLS.length)];
      try {
        const shaRes = await fetch("https://api.github.com/repos/freebuisness/assets/commits?t=" + Date.now());
        if (shaRes && shaRes.status === 200) {
          const shaJson = await shaRes.json();
          const sha = shaJson && shaJson[0] && shaJson[0].sha;
          if (sha) chosenUrl = `https://cdn.jsdelivr.net/gh/freebuisness/assets@${sha}/zones.json`;
        }
      } catch (e) {}

      const res = await fetch(chosenUrl + "?t=" + Date.now());
      const data = await res.json();
      GN_ZONES = injectCustomBlurpleGames(Array.isArray(data) ? data : []);
      if (GN_ZONES[0]) GN_ZONES[0].featured = true;
      await Promise.all([
        fetchGnPopularity("year"),
        fetchGnPopularity("month"),
        fetchGnPopularity("week"),
        fetchGnPopularity("day")
      ]);
      return GN_ZONES;
    })();

    try {
      return await GN_LOADING_PROMISE;
    } finally {
      GN_LOADING_PROMISE = null;
    }
  }

  function getSortedAndFilteredGnZones() {
    let list = [...GN_ZONES];
    if (GN_SEARCH_QUERY.trim()) {
      const q = GN_SEARCH_QUERY.toLowerCase().trim();
      list = list.filter(z => (z.name || "").toLowerCase().includes(q));
    }
    if (GN_TAG_FILTER && GN_TAG_FILTER !== "none") {
      list = list.filter(z => Array.isArray(z.special) && z.special.includes(GN_TAG_FILTER));
    }

    if (GN_SORT_BY === "name") {
      list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    } else if (GN_SORT_BY === "id") {
      list.sort((a, b) => (a.id || 0) - (b.id || 0));
    } else if (GN_SORT_BY === "popular") {
      list.sort((a, b) => ((GN_POPULARITY.year?.[b.id]) ?? 0) - ((GN_POPULARITY.year?.[a.id]) ?? 0));
    } else if (GN_SORT_BY === "trendingMonth") {
      list.sort((a, b) => ((GN_POPULARITY.month?.[b.id]) ?? 0) - ((GN_POPULARITY.month?.[a.id]) ?? 0));
    } else if (GN_SORT_BY === "trendingWeek") {
      list.sort((a, b) => ((GN_POPULARITY.week?.[b.id]) ?? 0) - ((GN_POPULARITY.week?.[a.id]) ?? 0));
    } else if (GN_SORT_BY === "trendingDay") {
      list.sort((a, b) => ((GN_POPULARITY.day?.[b.id]) ?? 0) - ((GN_POPULARITY.day?.[a.id]) ?? 0));
    }

    // Keep built-in Blurple games (negative ids) pinned to the top
    list.sort((a, b) => {
      const aCustom = Number(a.id) < 0 ? 1 : 0;
      const bCustom = Number(b.id) < 0 ? 1 : 0;
      return bCustom - aCustom;
    });
    return list;
  }

  function getUserRichPresence(username) {
    if (!username) return { game: "Chatting", details: "In chat", startedAt: Date.now(), isPlaying: false, status: "online", cover: "", zoneId: null };
    const key = username.toLowerCase().trim();
    if (RICH_PRESENCE && RICH_PRESENCE[key]) return RICH_PRESENCE[key];
    if (RICH_PRESENCE && RICH_PRESENCE[username]) return RICH_PRESENCE[username];
    const matchedKey = RICH_PRESENCE && Object.keys(RICH_PRESENCE).find(k => String(k).toLowerCase().trim() === key);
    if (matchedKey) return RICH_PRESENCE[matchedKey];
    return { game: "Chatting", details: "Online", startedAt: Date.now(), isPlaying: false, status: "online", cover: "", zoneId: null };
  }

  function formatElapsed(startedAt) {
    if (!startedAt) return "00:00";
    const diffSec = Math.max(0, Math.floor((Date.now() - startedAt) / 1000));
    const hrs = Math.floor(diffSec / 3600);
    const mins = Math.floor((diffSec % 3600) / 60);
    const secs = diffSec % 60;
    const pad = (n) => String(n).padStart(2, '0');
    if (hrs > 0) return `${hrs}:${pad(mins)}:${pad(secs)} elapsed`;
    return `${pad(mins)}:${pad(secs)} elapsed`;
  }

  function getActiveGamePresence() {
    if (GN_ACTIVE_ZONE) {
      return {
        game: GN_ACTIVE_ZONE.name || "Game",
        details: GN_ACTIVE_ZONE.author ? `by ${GN_ACTIVE_ZONE.author}` : "Playing a game",
        isPlaying: true,
        cover: resolveGnUrl(GN_ACTIVE_ZONE.cover || ""),
        zoneId: GN_ACTIVE_ZONE.id
      };
    }
    if (currentProfile) {
      const cur = getUserRichPresence(currentProfile.name);
      if (cur && cur.isPlaying && cur.game && cur.game !== "Chatting" && cur.game !== "Blurple Lobby" && cur.game !== "Away") {
        return {
          game: cur.game,
          details: cur.details || "Playing a game",
          isPlaying: true,
          cover: cur.cover || "",
          zoneId: cur.zoneId !== undefined ? cur.zoneId : null
        };
      }
    }
    return null;
  }

  function getCurrentChattingPresence() {
    const activeGame = getActiveGamePresence();
    if (activeGame) {
      return activeGame;
    }
    if (currentMode === "dm" && activeDmUser) {
      return { game: "Chatting", details: `DM with ${activeDmUser.name}`, isPlaying: false, cover: "", zoneId: null };
    }
    if (currentMode === "group" && activeGroupChat) {
      return { game: "Chatting", details: `In ${activeGroupChat.name}`, isPlaying: false, cover: "", zoneId: null };
    }
    if (currentMode === "server") {
      return { game: "Chatting", details: `In #${currentChannel}`, isPlaying: false, cover: "", zoneId: null };
    }
    if (currentMode === "gaming" && currentChannel !== "arcade-hub") {
      return { game: "Chatting", details: `In #${currentChannel}`, isPlaying: false, cover: "", zoneId: null };
    }
    if (currentMode === "links") {
      return { game: "Chatting", details: `In Link Sharing #${currentChannel}`, isPlaying: false, cover: "", zoneId: null };
    }
    return { game: "Chatting", details: "In server", isPlaying: false, cover: "", zoneId: null };
  }

  function syncChattingPresenceIfNotPlaying(broadcastCloud = true) {
    if (!currentProfile) return;
    const activeGame = getActiveGamePresence();
    if (activeGame) {
      // Keep the user's active game presence visible across all tabs/channels!
      setUserRichPresence(activeGame.game, activeGame.details, true, broadcastCloud, {
        cover: activeGame.cover,
        zoneId: activeGame.zoneId,
        status: "online"
      });
      return;
    }
    const chatState = getCurrentChattingPresence();
    setUserRichPresence(chatState.game, chatState.details, chatState.isPlaying, broadcastCloud, {
      cover: chatState.cover,
      zoneId: chatState.zoneId,
      status: "online"
    });
  }

  let LAST_USER_ACTIVITY_TS = Date.now();
  ['mousemove', 'keydown', 'click', 'scroll'].forEach(evt => {
    window.addEventListener(evt, () => {
      const wasIdle = (Date.now() - LAST_USER_ACTIVITY_TS) > 180000;
      LAST_USER_ACTIVITY_TS = Date.now();
      if (wasIdle && currentProfile) {
        const cur = getUserRichPresence(currentProfile.name);
        if (cur.status === 'idle') {
          syncChattingPresenceIfNotPlaying(true);
        }
      }
    }, { passive: true });
  });

  function setUserRichPresence(gameName, detailsText, isPlaying = true, broadcastCloud = true, extra = {}) {
    if (!currentProfile) return;
    const key = currentProfile.name.toLowerCase().trim();
    const prev = RICH_PRESENCE[key] || RICH_PRESENCE[currentProfile.name];
    const sameGame = prev && prev.game === gameName && prev.isPlaying === Boolean(isPlaying);
    RICH_PRESENCE[key] = {
      game: gameName || "Chatting",
      details: detailsText || (isPlaying ? "Playing a game" : "Chatting"),
      startedAt: sameGame && prev.startedAt ? prev.startedAt : Date.now(),
      isPlaying: Boolean(isPlaying),
      status: extra.status || "online",
      cover: extra.cover !== undefined ? extra.cover : (sameGame ? prev.cover : ""),
      zoneId: extra.zoneId !== undefined ? extra.zoneId : (sameGame ? prev.zoneId : null),
      updatedAt: Date.now()
    };

    const mIdx = OTHER_MEMBERS.findIndex(m => m.name.toLowerCase() === key);
    if (mIdx !== -1) {
      OTHER_MEMBERS[mIdx].status = RICH_PRESENCE[key].status;
    }

    try {
      localStorage.setItem('blurple_rp_v1', JSON.stringify(RICH_PRESENCE));
    } catch (e) {}
    if (broadcastCloud) syncGlobalStateToCloud();
    renderMembers();
    renderSidebar();
  }

  function setServerVisualActive(mode) {
    homeBtn.classList.remove('active');
    homeBtnWrap.classList.remove('active');
    serverBtn.classList.remove('active');
    serverBtnWrap.classList.remove('active');
    const gBtn = document.getElementById('gamingServerBtn');
    const gWrap = document.getElementById('gamingServerBtnWrap');
    if (gBtn) gBtn.classList.remove('active');
    if (gWrap) gWrap.classList.remove('active');
    const lBtn = document.getElementById('linksServerBtn');
    const lWrap = document.getElementById('linksServerBtnWrap');
    if (lBtn) lBtn.classList.remove('active');
    if (lWrap) lWrap.classList.remove('active');

    if (mode === "dm" || mode === "group") {
      homeBtn.classList.add('active');
      homeBtnWrap.classList.add('active');
    } else if (mode === "gaming") {
      if (gBtn) gBtn.classList.add('active');
      if (gWrap) gWrap.classList.add('active');
    } else if (mode === "links") {
      if (lBtn) lBtn.classList.add('active');
      if (lWrap) lWrap.classList.add('active');
    } else {
      serverBtn.classList.add('active');
      serverBtnWrap.classList.add('active');
    }
  }

  function openLinksServer(channelOverride) {
    removeGroupHeaderActions();
    clearReplyTarget();
    currentMode = "links";
    activeDmUser = null;
    activeGroupChat = null;
    currentChannel = channelOverride || (LINK_CHANNELS.includes(currentChannel) ? currentChannel : "web-links");
    UNREAD_COUNTS[currentChannel] = 0;
    setServerVisualActive("links");
    membersPanel.style.display = 'flex';
    inputArea.style.display = 'block';
    channelNameEl.textContent = currentChannel;
    headerIcon.innerHTML = ICONS.link;
    input.placeholder = currentChannel === "game-links"
      ? "Share a game link in #game-links..."
      : "Share a link in #web-links...";
    updateGlobalBadges();
    renderSidebar();
    renderMembers();
    checkAnnouncementsInputState();
    syncChattingPresenceIfNotPlaying(true);
    syncAllMessages(true);
  }

  function openGamingServer(channelOverride) {
    removeGroupHeaderActions();
    currentMode = "gaming";
    activeDmUser = null;
    activeGroupChat = null;
    currentChannel = channelOverride || (GAMING_CHANNELS.includes(currentChannel) ? currentChannel : "arcade-hub");
    UNREAD_COUNTS[currentChannel] = 0;
    setServerVisualActive("gaming");
    membersPanel.style.display = 'flex';
    channelNameEl.textContent = currentChannel;
    headerIcon.innerHTML = ICONS.hash;
    input.placeholder = `Message #${currentChannel}`;
    updateGlobalBadges();
    renderSidebar();
    renderMembers();
    if (currentChannel !== 'arcade-hub') syncChattingPresenceIfNotPlaying(true);
    renderGamingView();
  }

  function injectBaseHref(rawHtml, gameUrl) {
    const baseHref = gameUrl.endsWith("/")
      ? gameUrl
      : (gameUrl.substring(0, gameUrl.lastIndexOf("/") + 1) || (GN_HTML_URL + "/"));
    if (/<base\s/i.test(rawHtml)) return rawHtml;
    if (/<head[^>]*>/i.test(rawHtml)) {
      return rawHtml.replace(/<head([^>]*)>/i, `<head$1><base href="${baseHref}">`);
    }
    return `<head><base href="${baseHref}"></head>` + rawHtml;
  }

  async function launchGnZone(zoneObj) {
    if (!zoneObj) return;
    const resolvedUrl = resolveGnUrl(zoneObj.url);
    setUserRichPresence(zoneObj.name || "Arcade Game", zoneObj.author ? `by ${zoneObj.author}` : "Playing in Arcade", true, true, { cover: resolveGnUrl(zoneObj.cover || ""), zoneId: zoneObj.id, status: "online" });

    GN_ACTIVE_ZONE = zoneObj;
    await renderGamingView();

    const frameEl = document.getElementById("gnActiveFrame");
    if (!frameEl) return;

    try {
      const fetchUrl = resolvedUrl + (resolvedUrl.includes("?") ? "&" : "?") + "t=" + Date.now();
      const res = await fetch(fetchUrl);
      const htmlText = await res.text();
      frameEl.srcdoc = injectBaseHref(htmlText, resolvedUrl);
    } catch (err) {
      frameEl.removeAttribute("srcdoc");
      frameEl.src = resolvedUrl;
      showToast("Embedded game frame directly", false);
    }
  }

  async function renderGamingView() {
    if (currentChannel !== "arcade-hub") {
      inputArea.style.display = 'block';
      checkAnnouncementsInputState();
      syncAllMessages(true);
      return;
    }

    inputArea.style.display = 'none';
    if (!GN_ZONES.length) {
      messagesEl.innerHTML = `<div class="loading-msg">Loading games...</div>`;
      try {
        await loadGnZones(false);
      } catch (e) {
        // Still show built-in Blurple games if remote catalog fails
        GN_ZONES = injectCustomBlurpleGames([]);
      }
    } else {
      GN_ZONES = injectCustomBlurpleGames(GN_ZONES);
    }

    const filteredList = getSortedAndFilteredGnZones();

    let playerStageHtml = '';
    if (GN_ACTIVE_ZONE) {
      const activeIsMp = Array.isArray(GN_ACTIVE_ZONE.special) && GN_ACTIVE_ZONE.special.map(s => String(s).toLowerCase()).includes("multiplayer");
      playerStageHtml = `
        <div class="gn-player-stage">
          <div class="gn-player-bar">
            <div class="gn-player-title">
              <span>${escapeHtml(GN_ACTIVE_ZONE.name)}</span>
              ${activeIsMp ? `<span class="gn-card-badge multiplayer" style="position:static;">Multiplayer</span>` : ""}
            </div>
            <div class="gn-player-actions">
              <button class="gn-player-btn" id="gnFullscreenBtn" type="button">Fullscreen</button>
              <button class="gn-player-btn close" id="gnCloseBtn" type="button">Close</button>
            </div>
          </div>
          <iframe id="gnActiveFrame" class="gn-iframe" allow="autoplay; fullscreen; gamepad; pointer-lock" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-pointer-lock allow-modals"></iframe>
        </div>
      `;
    }

    const renderCard = (z) => {
      const coverSrc = resolveGnUrl(z.cover || "");
      const safeName = escapeHtml(z.name || "Game");
      const firstChar = escapeHtml((z.name || "G")[0].toUpperCase());
      const isMultiplayer = Array.isArray(z.special) && z.special.map(s => String(s).toLowerCase()).includes("multiplayer");
      const badgeHtml = isMultiplayer
        ? `<span class="gn-card-badge multiplayer">Multiplayer</span>`
        : "";
      return `
        <div class="gn-card" data-gn-id="${escapeHtml(String(z.id))}" title="${safeName}${isMultiplayer ? ' • Multiplayer' : ''}">
          <div class="gn-card-media">
            ${badgeHtml}
            <img src="${coverSrc}" alt="${safeName}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.style.display='none';this.parentNode.insertAdjacentHTML('beforeend','<div style=\'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#1e1f22;font-size:24px;font-weight:700;color:#5865f2\'>${firstChar}</div>');">
          </div>
          <div class="gn-card-title">${safeName}</div>
        </div>
      `;
    };

    messagesEl.innerHTML = `
      <div class="gn-view">
        <div class="gn-header-minimal">
          <h2>Arcade</h2>
          <span>${filteredList.length} games</span>
        </div>

        ${playerStageHtml}

        <div class="gn-toolbar">
          <input type="text" class="gn-search" id="gnSearchInput" placeholder="Search games..." value="${escapeHtml(GN_SEARCH_QUERY)}">
          <select class="gn-select" id="gnSortSelect">
            <option value="name" ${GN_SORT_BY === "name" ? "selected" : ""}>A–Z</option>
            <option value="popular" ${GN_SORT_BY === "popular" ? "selected" : ""}>Popular</option>
            <option value="trendingWeek" ${GN_SORT_BY === "trendingWeek" ? "selected" : ""}>Trending</option>
            <option value="id" ${GN_SORT_BY === "id" ? "selected" : ""}>Newest</option>
          </select>
        </div>

        <div class="gn-grid" id="gnAllGrid">
          ${filteredList.length ? filteredList.map(renderCard).join('') : `<div class="loading-msg">No games found.</div>`}
        </div>
      </div>
    `;

    const searchEl = document.getElementById("gnSearchInput");
    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        GN_SEARCH_QUERY = e.target.value;
        renderGamingView();
        const refocused = document.getElementById("gnSearchInput");
        if (refocused) {
          refocused.focus();
          refocused.setSelectionRange(refocused.value.length, refocused.value.length);
        }
      });
    }

    const sortEl = document.getElementById("gnSortSelect");
    if (sortEl) {
      sortEl.addEventListener("change", (e) => {
        GN_SORT_BY = e.target.value;
        renderGamingView();
      });
    }

    messagesEl.querySelectorAll("[data-gn-id]").forEach(card => {
      card.addEventListener("click", () => {
        const zId = card.dataset.gnId;
        const found = GN_ZONES.find(item => String(item.id) === String(zId));
        if (found) launchGnZone(found);
      });
    });

    if (GN_ACTIVE_ZONE) {
      const closeBtn = document.getElementById("gnCloseBtn");
      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          GN_ACTIVE_ZONE = null;
          setUserRichPresence("Blurple Lobby", "Online", false, true);
          renderGamingView();
        });
      }
      const fsBtn = document.getElementById("gnFullscreenBtn");
      if (fsBtn) {
        fsBtn.addEventListener("click", () => {
          const fr = document.getElementById("gnActiveFrame");
          if (fr && fr.requestFullscreen) fr.requestFullscreen().catch(() => {});
        });
      }
    }
  }

  
  let pendingAvatarCrop = { zoom: 1, x: 0, y: 0, rotate: 0 };
  let activeCropState = { zoom: 1, x: 0, y: 0, rotate: 0 };
  let cropDragActive = false;
  let cropDragStart = { x: 0, y: 0 };

  function renderAvatarInnerHtml(pfpUrl, fallbackChar, bgColor, cropObj = null) {
    if (pfpUrl && String(pfpUrl).trim() !== "") {
      const safeUrl = String(pfpUrl).trim().replace(/"/g, '&quot;');
      const z = cropObj && Number(cropObj.zoom) ? Number(cropObj.zoom) : 1;
      const ox = cropObj && Number(cropObj.x) ? Number(cropObj.x) : 0;
      const oy = cropObj && Number(cropObj.y) ? Number(cropObj.y) : 0;
      const rot = cropObj && Number(cropObj.rotate) ? Number(cropObj.rotate) : 0;
      const hasTransform = (z !== 1 || ox !== 0 || oy !== 0 || rot !== 0);
      const styleAttr = hasTransform
        ? `style="width:100%;height:100%;object-fit:cover;transform:translate(${ox}%, ${oy}%) scale(${z}) rotate(${rot}deg);transform-origin:center center;"`
        : `style="width:100%;height:100%;object-fit:cover;"`;
      return `<img src="${safeUrl}" ${styleAttr} referrerpolicy="no-referrer" onerror="this.onerror=null;this.parentNode.innerHTML='${escapeHtml(fallbackChar)}';this.parentNode.style.background='${bgColor || '#5865f2'}';">`;
    }
    return escapeHtml(fallbackChar);
  }

  function updateProfileLivePreview() {
    if (!currentProfile) return;
    const previewBanner = document.getElementById('profilePreviewBanner');
    const previewAvatar = document.getElementById('profilePreviewAvatar');
    const previewName = document.getElementById('profilePreviewName');
    const previewBadge = document.getElementById('profilePreviewBadge');

    const nameVal = (editNameInput ? editNameInput.value.trim() : '') || currentProfile.name || 'User';
    const pfpVal = editAvatarInput ? editAvatarInput.value.trim() : '';
    const bannerVal = (editBannerInput ? editBannerInput.value.trim() : '') || DEFAULT_BANNER;
    const badgeVal = (editBadgeTextInput ? editBadgeTextInput.value.trim().toUpperCase() : '');
    const colorVal = (editColorInput ? editColorInput.value.trim() : '') || '#5865f2';

    if (previewBanner) previewBanner.src = bannerVal;
    if (previewName) previewName.textContent = nameVal;
    if (previewBadge) {
      if (badgeVal) {
        previewBadge.textContent = badgeVal;
        previewBadge.style.display = 'inline-flex';
      } else {
        previewBadge.style.display = 'none';
      }
    }
    if (previewAvatar) {
      if (pfpVal) {
        previewAvatar.innerHTML = renderAvatarInnerHtml(pfpVal, nameVal[0] || 'U', colorVal, pendingAvatarCrop);
        previewAvatar.style.background = 'transparent';
      } else {
        previewAvatar.textContent = nameVal[0] || 'U';
        previewAvatar.style.background = colorVal;
      }
    }
  }

  function applyCropperVisuals() {
    const imgEl = document.getElementById('cropTargetImg');
    const sliderEl = document.getElementById('cropZoomSlider');
    const viewportEl = document.getElementById('cropViewport');
    if (!imgEl || !viewportEl) return;

    if (sliderEl) sliderEl.value = String(activeCropState.zoom);

    const vw = viewportEl.clientWidth || 280;
    const vh = viewportEl.clientHeight || 280;
    const nw = imgEl.naturalWidth || vw;
    const nh = imgEl.naturalHeight || vh;
    const baseScale = Math.max(vw / nw, vh / nh);
    const displayW = nw * baseScale;
    const displayH = nh * baseScale;

    imgEl.style.width = displayW + 'px';
    imgEl.style.height = displayH + 'px';
    const pxX = (activeCropState.x / 100) * vw;
    const pxY = (activeCropState.y / 100) * vh;
    imgEl.style.transform = `translate(-50%, -50%) translate(${pxX}px, ${pxY}px) scale(${activeCropState.zoom}) rotate(${activeCropState.rotate}deg)`;
  }

  function openImageEditorModal(imageUrl) {
    const cleanUrl = (imageUrl || '').trim();
    if (!cleanUrl) {
      avatarFileInput.click();
      return;
    }
    activeCropState = {
      zoom: Number(pendingAvatarCrop.zoom) || 1,
      x: Number(pendingAvatarCrop.x) || 0,
      y: Number(pendingAvatarCrop.y) || 0,
      rotate: Number(pendingAvatarCrop.rotate) || 0
    };
    const modal = document.getElementById('imageEditorModal');
    const imgEl = document.getElementById('cropTargetImg');
    imgEl.onload = () => applyCropperVisuals();
    imgEl.src = cleanUrl;
    modal.classList.remove('hidden');
    requestAnimationFrame(() => applyCropperVisuals());
  }

  function closeImageEditorModal() {
    document.getElementById('imageEditorModal').classList.add('hidden');
  }

  function openProfileSettings() {
    if (!currentProfile) return;
    editNameInput.value = currentProfile.name || "";
    editAvatarInput.value = currentProfile.pfp || "";
    editBannerInput.value = currentProfile.banner || "";
    editBadgeTextInput.value = currentProfile.badge || "";
    editColorInput.value = currentProfile.color || "#5865f2";
    pendingAvatarCrop = currentProfile.pfpCrop
      ? { ...currentProfile.pfpCrop }
      : { zoom: 1, x: 0, y: 0, rotate: 0 };
    const newPrivatePassEl = document.getElementById('editPrivatePassInput');
    if (newPrivatePassEl) newPrivatePassEl.value = "";
    const curRp = getUserRichPresence(currentProfile.name);
    const rpGameEl = document.getElementById('editRpGameInput');
    const rpDetEl = document.getElementById('editRpDetailsInput');
    if (rpGameEl) rpGameEl.value = curRp.game || "";
    if (rpDetEl) rpDetEl.value = curRp.details || "";
    updateProfileLivePreview();
    profileModal.classList.remove('hidden');
    if (editNameInput) editNameInput.focus();
  }

  [editNameInput, editAvatarInput, editBannerInput, editBadgeTextInput, editColorInput].forEach(inp => {
    if (inp) inp.addEventListener('input', updateProfileLivePreview);
  });

  const openAvatarCropperBtn = document.getElementById('openAvatarCropperBtn');
  const profilePreviewAvatar = document.getElementById('profilePreviewAvatar');
  const clearAvatarBtn = document.getElementById('clearAvatarBtn');
  if (openAvatarCropperBtn) {
    openAvatarCropperBtn.addEventListener('click', () => openImageEditorModal(editAvatarInput.value));
  }
  if (profilePreviewAvatar) {
    profilePreviewAvatar.addEventListener('click', () => openImageEditorModal(editAvatarInput.value));
  }
  if (clearAvatarBtn) {
    clearAvatarBtn.addEventListener('click', () => {
      editAvatarInput.value = '';
      pendingAvatarCrop = { zoom: 1, x: 0, y: 0, rotate: 0 };
      updateProfileLivePreview();
    });
  }

  // Cropper Modal Drag, Zoom, Rotate, Reset, Apply Listeners
  const cropViewport = document.getElementById('cropViewport');
  const cropZoomSlider = document.getElementById('cropZoomSlider');
  const cropRotateBtn = document.getElementById('cropRotateBtn');
  const cropResetBtn = document.getElementById('cropResetBtn');
  const closeImageEditorBtn = document.getElementById('closeImageEditorBtn');
  const cancelImageEditorBtn = document.getElementById('cancelImageEditorBtn');
  const applyImageEditorBtn = document.getElementById('applyImageEditorBtn');

  if (cropViewport) {
    cropViewport.addEventListener('pointerdown', (e) => {
      cropDragActive = true;
      cropDragStart = { x: e.clientX, y: e.clientY };
      cropViewport.setPointerCapture(e.pointerId);
    });
    cropViewport.addEventListener('pointermove', (e) => {
      if (!cropDragActive) return;
      const vw = cropViewport.clientWidth || 280;
      const vh = cropViewport.clientHeight || 280;
      const dxPct = ((e.clientX - cropDragStart.x) / vw) * 100;
      const dyPct = ((e.clientY - cropDragStart.y) / vh) * 100;
      cropDragStart = { x: e.clientX, y: e.clientY };
      activeCropState.x = Math.max(-75, Math.min(75, activeCropState.x + dxPct));
      activeCropState.y = Math.max(-75, Math.min(75, activeCropState.y + dyPct));
      applyCropperVisuals();
    });
    const endCropDrag = () => { cropDragActive = false; };
    cropViewport.addEventListener('pointerup', endCropDrag);
    cropViewport.addEventListener('pointercancel', endCropDrag);
    cropViewport.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.08 : -0.08;
      activeCropState.zoom = Math.max(1, Math.min(3, Number((activeCropState.zoom + delta).toFixed(2))));
      applyCropperVisuals();
    }, { passive: false });
  }
  if (cropZoomSlider) {
    cropZoomSlider.addEventListener('input', () => {
      activeCropState.zoom = parseFloat(cropZoomSlider.value) || 1;
      applyCropperVisuals();
    });
  }
  if (cropRotateBtn) {
    cropRotateBtn.addEventListener('click', () => {
      activeCropState.rotate = (activeCropState.rotate + 90) % 360;
      applyCropperVisuals();
    });
  }
  if (cropResetBtn) {
    cropResetBtn.addEventListener('click', () => {
      activeCropState = { zoom: 1, x: 0, y: 0, rotate: 0 };
      applyCropperVisuals();
    });
  }
  if (closeImageEditorBtn) closeImageEditorBtn.addEventListener('click', closeImageEditorModal);
  if (cancelImageEditorBtn) cancelImageEditorBtn.addEventListener('click', closeImageEditorModal);
  if (applyImageEditorBtn) {
    applyImageEditorBtn.addEventListener('click', () => {
      pendingAvatarCrop = { ...activeCropState };
      updateProfileLivePreview();
      closeImageEditorModal();
      showToast('Avatar framing applied!');
    });
  }

  document.getElementById('logoutProfileBtn').addEventListener('click', () => {
    profileModal.classList.add('hidden');
    currentProfile = null;
    currentProfileKey = null;
    renderLoginProfiles();
    loginScreen.classList.remove('hidden');
  });
  closeProfileModal.addEventListener('click', () => profileModal.classList.add('hidden'));

  uploadAvatarFileBtn.addEventListener('click', () => avatarFileInput.click());
  uploadBannerFileBtn.addEventListener('click', () => bannerFileInput.click());

  avatarFileInput.addEventListener('change', async () => {
    const file = avatarFileInput.files[0];
    if (!file) return;
    const isGif = file.type === 'image/gif' || file.name.toLowerCase().endsWith('.gif');
    showToast(isGif ? 'Uploading animated GIF...' : 'Processing avatar...');
    try {
      const url = await uploadImageUniversal(file, true);
      editAvatarInput.value = url;
      pendingAvatarCrop = { zoom: 1, x: 0, y: 0, rotate: 0 };
      updateProfileLivePreview();
      openImageEditorModal(url);
      showToast(isGif ? 'GIF loaded! Adjust framing & click Apply' : 'Image loaded! Adjust framing & click Apply');
    } catch (e) {
      showToast('Avatar upload failed', true);
    }
    avatarFileInput.value = "";
  });

  bannerFileInput.addEventListener('change', async () => {
    const file = bannerFileInput.files[0];
    if (!file) return;
    showToast('Processing banner GIF...');
    try {
      const url = await uploadImageUniversal(file, false);
      editBannerInput.value = url;
      updateProfileLivePreview();
      showToast('Banner ready!');
    } catch (e) {
      showToast('Banner upload failed', true);
    }
    bannerFileInput.value = "";
  });

  saveProfileBtn.addEventListener('click', async () => {
    if (!currentProfile) return;
    const oldName = currentProfile.name;
    const newName = editNameInput.value.trim() || oldName;
    const newPfp = editAvatarInput.value.trim() || null;
    const newBanner = editBannerInput.value.trim() || DEFAULT_BANNER;
    const newBadge = editBadgeTextInput.value.trim().toUpperCase();
    const newColor = editColorInput.value.trim() || "#5865f2";

    currentProfile.name = newName;
    currentProfile.pfp = newPfp;
    currentProfile.pfpCrop = newPfp ? { ...pendingAvatarCrop } : null;
    currentProfile.banner = newBanner;
    currentProfile.badge = newBadge;
    currentProfile.color = newColor;

    const oldLower = oldName.toLowerCase().trim();
    const newLower = newName.toLowerCase().trim();

    const rpGameEl = document.getElementById('editRpGameInput');
    const rpDetEl = document.getElementById('editRpDetailsInput');
    const rpGameVal = rpGameEl ? rpGameEl.value.trim() : "";
    const rpDetVal = rpDetEl ? rpDetEl.value.trim() : "";
    if (rpGameVal || rpDetVal) {
      const existingRp = getUserRichPresence(oldName);
      RICH_PRESENCE[newLower] = {
        ...existingRp,
        game: rpGameVal || "Blurple Lobby",
        details: rpDetVal || "Custom Rich Presence",
        startedAt: existingRp && existingRp.game === rpGameVal ? existingRp.startedAt : Date.now(),
        isPlaying: Boolean(rpGameVal),
        updatedAt: Date.now()
      };
      if (oldLower !== newLower && RICH_PRESENCE[oldLower]) {
        delete RICH_PRESENCE[oldLower];
      }
      try { localStorage.setItem('blurple_rp_v1', JSON.stringify(RICH_PRESENCE)); } catch (e) {}
    }

    const newPrivatePassEl = document.getElementById('editPrivatePassInput');
    if (newPrivatePassEl && newPrivatePassEl.value.trim() !== "") {
      const salt = generateSaltHex(16);
      currentProfile.passSalt = salt;
      currentProfile.passHash = await deriveSaltedPasswordHash(newPrivatePassEl.value.trim(), salt);
      newPrivatePassEl.value = "";
    }

    const targetKey = currentProfileKey || newLower;
    PROFILES[targetKey] = { ...currentProfile };
    if (currentProfileKey && oldLower !== newLower && currentProfileKey === oldLower && !PROFILES[newLower]) {
      PROFILES[newLower] = { ...currentProfile };
      delete PROFILES[oldLower];
      currentProfileKey = newLower;
    }

    const memberIndex = OTHER_MEMBERS.findIndex(m => m.name.toLowerCase().trim() === oldLower);
    if (memberIndex !== -1) {
      OTHER_MEMBERS[memberIndex].name = newName;
      OTHER_MEMBERS[memberIndex].color = newColor;
      OTHER_MEMBERS[memberIndex].pfp = newPfp;
      OTHER_MEMBERS[memberIndex].pfpCrop = newPfp ? { ...pendingAvatarCrop } : null;
      OTHER_MEMBERS[memberIndex].banner = newBanner;
      OTHER_MEMBERS[memberIndex].badge = newBadge;
    } else {
      OTHER_MEMBERS.push({
        name: newName,
        color: newColor,
        status: "online",
        activity: currentProfile.badge === "OWNER" ? "Owner" : "Member",
        pfp: newPfp,
        banner: newBanner,
        badge: newBadge
      });
    }

    if (currentMode === "dm" && activeDmUser && activeDmUser.name.toLowerCase().trim() === oldLower) {
      activeDmUser = { ...activeDmUser, name: newName, color: newColor, pfp: newPfp, banner: newBanner, badge: newBadge };
      channelNameEl.textContent = newName;
    }

    await syncGlobalStateToCloud();
    profileModal.classList.add('hidden');
    renderSidebar();
    renderMembers();
    renderLoginProfiles();
    showToast('Profile saved & synced!');
  });

  function addCustomUser() {
    const name = prompt("Enter the first name of the person you want to add:");
    if (!name || !name.trim()) return;
    const cleanName = name.trim();

    if (OTHER_MEMBERS.some(m => m.name.toLowerCase() === cleanName.toLowerCase())) {
      showToast('User already exists', true);
      return;
    }

    const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    const newMember = {
      name: cleanName,
      color: randomColor,
      status: "online",
      activity: "Student",
      pfp: null,
      banner: DEFAULT_BANNER,
      badge: ""
    };

    OTHER_MEMBERS.push(newMember);

    const key = cleanName.toLowerCase();
    if (!PROFILES[key]) {
      PROFILES[key] = {
        name: cleanName,
        color: randomColor,
        pfp: null,
        banner: DEFAULT_BANNER,
        badge: "",
        passSalt: "",
        passHash: ""
      };
    }

    syncGlobalStateToCloud();
    renderSidebar();
    renderMembers();
    renderLoginProfiles();
    if (currentMode === "dm" && !activeDmUser) renderFriendsView();
    showToast(`Added ${cleanName} globally`);
  }

  function isFriend(username) {
    return FRIENDS_LIST.some(f => f.toLowerCase() === username.toLowerCase());
  }

  function toggleFriend(username) {
    const idx = FRIENDS_LIST.findIndex(f => f.toLowerCase() === username.toLowerCase());
    if (idx !== -1) {
      FRIENDS_LIST.splice(idx, 1);
      showToast(`Removed @${username} from friends`);
    } else {
      FRIENDS_LIST.push(username);
      showToast(`Added @${username} to friends!`);
    }
    saveStorageLocal();
    profileHoverCard.style.display = 'none';
    if (currentMode === "dm" && !activeDmUser) renderFriendsView();
  }

  function showHoverCard(memberObj, targetElement) {
    const profile = getProfileByName(memberObj.name) || memberObj;
    hoverCardBanner.src = profile.banner || DEFAULT_BANNER;
    
    if (profile.pfp && profile.pfp.trim() !== "") {
      hoverCardAvatarWrap.innerHTML = renderAvatarInnerHtml(profile.pfp, profile.name[0], profile.color, profile.pfpCrop);
      hoverCardAvatarWrap.style.background = 'transparent';
    } else {
      hoverCardAvatarWrap.innerHTML = escapeHtml(profile.name[0]);
      hoverCardAvatarWrap.style.background = profile.color || '#5865f2';
    }

    hoverCardName.textContent = profile.name;
    const rpInfo = getUserRichPresence(profile.name);
    let rpBlock = document.getElementById('hoverCardRpBlock');
    if (!rpBlock) {
      rpBlock = document.createElement('div');
      rpBlock.id = 'hoverCardRpBlock';
      rpBlock.className = 'card-rich-presence';
      hoverCardName.parentNode.insertBefore(rpBlock, hoverCardRole);
    }
    rpBlock.innerHTML = `
      <div class="card-rp-header">${rpInfo.isPlaying ? 'Playing a game' : 'Current status'}</div>
      <div class="card-rp-flex">
        ${rpInfo.cover ? `<img class="rp-thumb" src="${rpInfo.cover}" referrerpolicy="no-referrer" onerror="this.style.display='none'">` : ''}
        <div style="min-width:0;flex:1;">
          <div class="card-rp-game">${escapeHtml(rpInfo.game)}</div>
          <div class="card-rp-details">${escapeHtml(rpInfo.details)} • ${formatElapsed(rpInfo.startedAt)}</div>
        </div>
      </div>
    `;
    const role = memberObj.activity || 'Student';
    if (role === 'Owner') {
      hoverCardRole.innerHTML = `<span class="owner-badge">Owner</span> Owner`;
    } else if (role === 'Admin') {
      hoverCardRole.innerHTML = `<span class="admin-badge">Admin</span> Admin`;
    } else {
      hoverCardRole.innerHTML = role;
    }

    const isSelf = currentProfile && currentProfile.name.toLowerCase() === profile.name.toLowerCase();
    const alreadyFriend = isFriend(profile.name);

    let actionsHtml = `<button class="card-btn" id="cardDmBtn">Message</button>`;
    if (rpInfo.isPlaying && rpInfo.zoneId !== null && rpInfo.zoneId !== undefined) {
      actionsHtml += `<button class="card-btn" style="background:#23a559;" id="cardJoinGameBtn">Play Game</button>`;
    } else if (!isSelf) {
      actionsHtml += `<button class="card-btn secondary" id="cardFriendBtn">${alreadyFriend ? 'Remove Friend' : 'Add Friend'}</button>`;
    }
    hoverCardActions.innerHTML = actionsHtml;

    const joinGameBtn = document.getElementById('cardJoinGameBtn');
    if (joinGameBtn) {
      joinGameBtn.addEventListener('click', async () => {
        profileHoverCard.style.display = 'none';
        await openGamingServer("arcade-hub");
        const targetZone = GN_ZONES.find(z => String(z.id) === String(rpInfo.zoneId));
        if (targetZone) launchGnZone(targetZone);
      });
    }

    document.getElementById('cardDmBtn').addEventListener('click', () => {
      profileHoverCard.style.display = 'none';
      openDmWith(profile);
    });

    if (!isSelf) {
      document.getElementById('cardFriendBtn').addEventListener('click', () => {
        toggleFriend(profile.name);
      });
    }

    const existingOwnerControls = document.getElementById('hoverCardOwnerControls');
    if (existingOwnerControls) existingOwnerControls.remove();

    if (isCurrentUserOwner() && !isSelf) {
      const isTargetAdmin = memberObj.activity === "Admin";
      const isTimedOut = getActiveTimeoutMs(profile.name) > 0;
      const isBanned = isUserBanned(profile.name);

      const ownerBox = document.createElement('div');
      ownerBox.id = 'hoverCardOwnerControls';
      ownerBox.style.cssText = 'margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.08);display:flex;flex-wrap:wrap;gap:6px;';
      ownerBox.innerHTML = `
        <button type="button" class="card-btn" id="ownerRoleToggleBtn" style="background:#f1c40f;color:#111214;font-size:11px;padding:6px 8px;">
          ${isTargetAdmin ? 'Remove Admin' : 'Make Admin'}
        </button>
        <button type="button" class="card-btn secondary" id="ownerTimeoutBtn" style="font-size:11px;padding:6px 8px;">
          ${isTimedOut ? 'Remove Timeout' : 'Timeout 5m'}
        </button>
        <button type="button" class="card-btn secondary" id="ownerTimeout1hBtn" style="font-size:11px;padding:6px 8px;">
          Timeout 1h
        </button>
        <button type="button" class="card-btn" id="ownerBanBtn" style="background:#ed4245;font-size:11px;padding:6px 8px;">
          ${isBanned ? 'Unban' : 'Ban'}
        </button>
        <button type="button" class="card-btn" id="ownerKickBtn" style="background:#8b1e20;font-size:11px;padding:6px 8px;">
          Kick/Delete
        </button>
      `;
      hoverCardActions.parentNode.appendChild(ownerBox);

      document.getElementById('ownerRoleToggleBtn').addEventListener('click', () => {
        ownerSetRole(profile.name, isTargetAdmin ? 'Member' : 'Admin');
        profileHoverCard.style.display = 'none';
      });
      document.getElementById('ownerTimeoutBtn').addEventListener('click', () => {
        ownerTimeoutUser(profile.name, isTimedOut ? 0 : 5 * 60 * 1000);
        profileHoverCard.style.display = 'none';
      });
      document.getElementById('ownerTimeout1hBtn').addEventListener('click', () => {
        ownerTimeoutUser(profile.name, 60 * 60 * 1000);
        profileHoverCard.style.display = 'none';
      });
      document.getElementById('ownerBanBtn').addEventListener('click', () => {
        ownerToggleBanUser(profile.name);
        profileHoverCard.style.display = 'none';
      });
      document.getElementById('ownerKickBtn').addEventListener('click', () => {
        ownerRemoveUser(profile.name);
        profileHoverCard.style.display = 'none';
      });
    }

    const rect = targetElement.getBoundingClientRect();
    const cardWidth = 300;
    let left = rect.left - cardWidth - 12;
    if (left < 10) left = rect.right + 12;
    let top = rect.top;
    if (top + 220 > window.innerHeight) top = window.innerHeight - 230;

    profileHoverCard.style.left = left + 'px';
    profileHoverCard.style.top = top + 'px';
    profileHoverCard.style.display = 'block';
  }

  function hideHoverCardSoon() {
    hoverTimeout = setTimeout(() => {
      profileHoverCard.style.display = 'none';
    }, 250);
  }

  profileHoverCard.addEventListener('mouseenter', () => { if (hoverTimeout) clearTimeout(hoverTimeout); });
  profileHoverCard.addEventListener('mouseleave', () => { profileHoverCard.style.display = 'none'; });

  function getUserReadKey(channelId) {
    return `${currentProfile.name.toLowerCase()}::${channelId}`;
  }

  function updateGlobalBadges() {
    if (!currentProfile) return;

    let totalServerUnread = 0;
    SERVER_CHANNELS.forEach(ch => {
      totalServerUnread += (UNREAD_COUNTS[ch] || 0);
    });

    let totalGamingUnread = 0;
    GAMING_CHANNELS.forEach(ch => {
      totalGamingUnread += (UNREAD_COUNTS[ch] || 0);
    });
    const gamingBadgeEl = document.getElementById('gamingUnreadBadge');
    const gamingWrapEl = document.getElementById('gamingServerBtnWrap');
    if (gamingBadgeEl && gamingWrapEl) {
      if (totalGamingUnread > 0) {
        gamingBadgeEl.textContent = totalGamingUnread > 99 ? '99+' : totalGamingUnread;
        gamingBadgeEl.style.display = 'flex';
        gamingWrapEl.classList.add('has-unread');
      } else {
        gamingBadgeEl.style.display = 'none';
        gamingWrapEl.classList.remove('has-unread');
      }
    }

    let totalLinksUnread = 0;
    LINK_CHANNELS.forEach(ch => {
      totalLinksUnread += (UNREAD_COUNTS[ch] || 0);
    });
    const linksBadgeEl = document.getElementById('linksUnreadBadge');
    const linksWrapEl = document.getElementById('linksServerBtnWrap');
    if (linksBadgeEl && linksWrapEl) {
      if (totalLinksUnread > 0) {
        linksBadgeEl.textContent = totalLinksUnread > 99 ? '99+' : totalLinksUnread;
        linksBadgeEl.style.display = 'flex';
        linksWrapEl.classList.add('has-unread');
      } else {
        linksBadgeEl.style.display = 'none';
        linksWrapEl.classList.remove('has-unread');
      }
    }

    let totalDmUnread = 0;
    OTHER_MEMBERS.forEach(m => {
      if (m.name.toLowerCase() === currentProfile.name.toLowerCase()) return;
      const dmId = getDmChannelId(currentProfile.name, m.name);
      totalDmUnread += (UNREAD_COUNTS[dmId] || 0);
    });
    getUserGroupChats().forEach(g => {
      totalDmUnread += (UNREAD_COUNTS[g.id] || 0);
    });

    if (totalServerUnread > 0) {
      serverUnreadBadge.textContent = totalServerUnread > 99 ? '99+' : totalServerUnread;
      serverUnreadBadge.style.display = 'flex';
      serverBtnWrap.classList.add('has-unread');
    } else {
      serverUnreadBadge.style.display = 'none';
      serverBtnWrap.classList.remove('has-unread');
    }

    if (totalDmUnread > 0) {
      homeUnreadBadge.textContent = totalDmUnread > 99 ? '99+' : totalDmUnread;
      homeUnreadBadge.style.display = 'flex';
      homeBtnWrap.classList.add('has-unread');
    } else {
      homeUnreadBadge.style.display = 'none';
      homeBtnWrap.classList.remove('has-unread');
    }

    const totalAll = totalServerUnread + totalGamingUnread + totalLinksUnread + totalDmUnread;
    document.title = totalAll > 0 ? `(${totalAll}) Schoology` : 'Schoology';
  }

  function checkAnnouncementsInputState() {
    renderOwnerHeaderButton();
    if (!currentProfile) return;
    const isAnnouncements = currentMode === "server" && currentChannel === "announcements";
    const userIsAdmin = canModerate();
    const remTimeout = getActiveTimeoutMs(currentProfile.name);
    const banned = isUserBanned(currentProfile.name);
    const lockedOut = Boolean(SERVER_SETTINGS.lockdown && !isCurrentUserOwner());

    const inputBoxContainer = document.getElementById('inputBoxContainer');
    if (!inputBoxContainer) return;

    let notice = document.getElementById('announcementsReadOnlyNotice');
    if (banned) {
      inputBoxContainer.style.display = 'none';
      if (!notice) {
        notice = document.createElement('div');
        notice.id = 'announcementsReadOnlyNotice';
        notice.style.cssText = 'text-align:center; color:#ed4245; font-size:14px; padding:12px; background:#2b2d31; border-radius:8px; margin-bottom:8px;';
        inputArea.prepend(notice);
      }
      notice.textContent = "You are banned from sending messages.";
    } else if (remTimeout > 0) {
      inputBoxContainer.style.display = 'none';
      if (!notice) {
        notice = document.createElement('div');
        notice.id = 'announcementsReadOnlyNotice';
        notice.style.cssText = 'text-align:center; color:#f0b232; font-size:14px; padding:12px; background:#2b2d31; border-radius:8px; margin-bottom:8px;';
        inputArea.prepend(notice);
      }
      notice.textContent = `You are timed out for ${formatRemainingTime(remTimeout)}.`;
    } else if (lockedOut) {
      inputBoxContainer.style.display = 'none';
      if (!notice) {
        notice = document.createElement('div');
        notice.id = 'announcementsReadOnlyNotice';
        notice.style.cssText = 'text-align:center; color:#f0b232; font-size:14px; padding:12px; background:#2b2d31; border-radius:8px; margin-bottom:8px;';
        inputArea.prepend(notice);
      }
      notice.textContent = "The server is currently locked down by the Owner.";
    } else if (isAnnouncements && !userIsAdmin) {
      inputBoxContainer.style.display = 'none';
      if (!notice) {
        notice = document.createElement('div');
        notice.id = 'announcementsReadOnlyNotice';
        notice.style.cssText = 'text-align:center; color:#949ba4; font-size:14px; padding:12px; background:#2b2d31; border-radius:8px; margin-bottom:8px;';
        inputArea.prepend(notice);
      }
      notice.textContent = "This is a read-only announcements channel. Only admins and owners can post here.";
    } else {
      inputBoxContainer.style.display = 'flex';
      if (notice) notice.remove();
    }
  }

  function openFriendsHome() {
    removeGroupHeaderActions();
    clearReplyTarget();
    currentMode = "dm";
    activeDmUser = null;
    activeGroupChat = null;
    setServerVisualActive("dm");
    membersPanel.style.display = 'none';
    inputArea.style.display = 'none';
    channelNameEl.textContent = "Friends";
    headerIcon.innerHTML = ICONS.friends;
    renderSidebar();
    syncChattingPresenceIfNotPlaying(true);
    renderFriendsView();
  }

  function openDmWith(targetUser) {
    removeGroupHeaderActions();
    clearReplyTarget();
    currentMode = "dm";
    activeDmUser = targetUser;
    activeGroupChat = null;
    currentChannel = getDmChannelId(currentProfile.name, targetUser.name);
    UNREAD_COUNTS[currentChannel] = 0;
    setServerVisualActive("dm");
    membersPanel.style.display = 'none';
    inputArea.style.display = 'block';
    channelNameEl.textContent = targetUser.name;
    headerIcon.innerHTML = ICONS.at;
    input.placeholder = `Message @${targetUser.name}`;
    updateGlobalBadges();
    renderSidebar();
    checkAnnouncementsInputState();
    syncChattingPresenceIfNotPlaying(true);
    syncAllMessages(true);
  }

  homeBtn.addEventListener('click', openFriendsHome);

  serverBtn.addEventListener('click', () => {
    removeGroupHeaderActions();
    clearReplyTarget();
    currentMode = "server";
    activeDmUser = null;
    activeGroupChat = null;
    setServerVisualActive("server");
    membersPanel.style.display = 'flex';
    inputArea.style.display = 'block';
    currentChannel = "announcements";
    UNREAD_COUNTS[currentChannel] = 0;
    updateGlobalBadges();
    renderSidebar();
    renderMembers();
    channelNameEl.textContent = "announcements";
    headerIcon.innerHTML = ICONS.hash;
    input.placeholder = "Message #announcements";
    checkAnnouncementsInputState();
    syncChattingPresenceIfNotPlaying(true);
    syncAllMessages(true);
  });

  function connectVoiceChannel(channelName) {
    inVoiceChannel = true;
    showToast(`Connected to Voice: ${channelName}`);
    renderSidebar();
    renderMembers();
  }

  function disconnectVoice() {
    inVoiceChannel = false;
    showToast('Disconnected from Voice');
    renderSidebar();
    renderMembers();
  }

  function renderFriendsView() {
    const friends = OTHER_MEMBERS.filter(m => m.name.toLowerCase() !== currentProfile.name.toLowerCase() && isFriend(m.name));
    const allUsers = OTHER_MEMBERS.filter(m => m.name.toLowerCase() !== currentProfile.name.toLowerCase());
    const displayList = friends.length > 0 ? friends : allUsers;

    messagesEl.innerHTML = `
      <div class="friends-view">
        <div class="friends-header-row">
          <div class="friends-title" style="margin:0">${friends.length > 0 ? 'Friends' : 'All Contacts'} — ${displayList.length}</div>
          <div style="display:flex;gap:8px;">
            <button class="btn-primary" id="createGroupFromFriendsBtn" style="background:#3ba55c;">${ICONS.plusSm}<span>New Group</span><span class="new-tag-pill" style="background:#1e1f22;">New</span></button>
            <button class="btn-primary" id="addPersonBtn">${ICONS.plusSm}<span>Add Person</span></button>
          </div>
        </div>
        <div class="friends-list">
          ${displayList.map(u => {
            const profile = getProfileByName(u.name) || u;
            const pfpUrl = profile.pfp;
            const avatarHtml = (pfpUrl && pfpUrl.trim() !== "") 
              ? renderAvatarInnerHtml(pfpUrl, u.name[0], u.color, profile.pfpCrop)
              : escapeHtml(u.name[0]);

            const isOwner = u.activity === "Owner";
            const isAdmin = u.activity === "Admin";
            const roleBadge = isOwner ? '<span class="owner-badge">Owner</span>' : (isAdmin ? '<span class="admin-badge">Admin</span>' : '');
            const customBadge = profile.badge ? `<span class="custom-badge">${escapeHtml(profile.badge)}</span>` : '';
            const dmId = getDmChannelId(currentProfile.name, u.name);
            const unread = UNREAD_COUNTS[dmId] || 0;
            return `
              <div class="friend-row" data-dm-user="${escapeHtml(u.name)}">
                <div class="friend-left" data-hover-user="${escapeHtml(u.name)}">
                  <div class="dm-avatar" style="background:${u.color}">
                    ${avatarHtml}
                    <div class="member-status status-${u.status}"></div>
                  </div>
                  <div>
                    <div class="dm-name" style="color:white;font-weight:600">${escapeHtml(u.name)} ${roleBadge} ${customBadge}</div>
                    <div class="dm-sub">${escapeHtml(u.activity || 'Student')}</div>
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:10px;">
                  ${unread > 0 ? `<span class="unread-badge">${unread > 99 ? '99+' : unread}</span>` : ''}
                  <button class="friend-msg-btn" title="Message">${ICONS.chatBubble}</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    document.getElementById('createGroupFromFriendsBtn').addEventListener('click', openCreateGroupModal);
    document.getElementById('addPersonBtn').addEventListener('click', addCustomUser);
    messagesEl.querySelectorAll('[data-dm-user]').forEach(row => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('.friend-msg-btn') || e.target.closest('.friend-left')) {
          const userObj = OTHER_MEMBERS.find(m => m.name.toLowerCase() === row.dataset.dmUser.toLowerCase());
          if (userObj) {
            const profile = getProfileByName(userObj.name) || userObj;
            openDmWith(profile);
          }
        }
      });
    });

    messagesEl.querySelectorAll('[data-hover-user]').forEach(el => {
      el.addEventListener('mouseenter', (e) => {
        if (hoverTimeout) clearTimeout(hoverTimeout);
        const userObj = OTHER_MEMBERS.find(m => m.name.toLowerCase() === el.dataset.hoverUser.toLowerCase());
        if (userObj) showHoverCard(userObj, el);
      });
      el.addEventListener('mouseleave', hideHoverCardSoon);
    });
  }

  function renderSidebar() {
    if (!currentProfile) return;
    if (currentMode === "server" || currentMode === "gaming" || currentMode === "links") {
      const channelItemsHtml = SERVER_CHANNELS.map(ch => {
        const isActive = currentChannel === ch;
        const unread = isActive ? 0 : (UNREAD_COUNTS[ch] || 0);
        return `
          <div class="sidebar-item ${isActive ? 'active' : ''} ${unread > 0 ? 'unread' : ''}" data-channel="${ch}">
            <span class="icon">${ICONS.hash}</span>
            <span>${ch}</span>
            ${unread > 0 ? `<span class="unread-badge">${unread > 99 ? '99+' : unread}</span>` : ''}
          </div>
        `;
      }).join('');

      let voiceBarHtml = '';
      if (inVoiceChannel) {
        voiceBarHtml = `
          <div class="voice-connected-bar">
            <div class="voice-status-info">
              <span style="width:8px;height:8px;background:#23a559;border-radius:50%;display:inline-block"></span>
              <div>
                <div style="font-size:13px;line-height:1.2;color:#ffffff">Voice Connected</div>
                <div style="font-size:11px;color:#949ba4">RTC / Blurple Audio</div>
              </div>
            </div>
            <div class="voice-controls">
              <button class="voice-control-btn" id="muteToggle" title="${isMuted ? 'Unmute' : 'Mute'}">${ICONS.mic}</button>
              <button class="voice-control-btn" id="deafenToggle" title="${isDeafened ? 'Undeafen' : 'Deafen'}">${ICONS.headset}</button>
              <button class="voice-control-btn disconnect" id="disconnectVoiceBtn" title="Disconnect">${ICONS.phoneDisconnect}</button>
            </div>
          </div>
        `;
      }

      const serverTitle = currentMode === "gaming"
        ? "Blurple Gaming"
        : (currentMode === "links" ? "Link Sharing" : "Blurple");

      sidebar.innerHTML = `
        <div class="sidebar-header">${serverTitle}</div>
        <div class="sidebar-section">
          ${currentMode === "gaming" ? `
            <div class="sidebar-category">Gaming Channels</div>
            ${GAMING_CHANNELS.map(ch => {
              const isActive = currentChannel === ch;
              const unread = isActive ? 0 : (UNREAD_COUNTS[ch] || 0);
              const label = ch === "arcade-hub" ? "arcade-hub (GN-Math)" : ch;
              return `
                <div class="sidebar-item ${isActive ? 'active' : ''} ${unread > 0 ? 'unread' : ''}" data-gaming-channel="${ch}">
                  <span class="icon">${ICONS.hash}</span>
                  <span>${label}</span>
                  ${unread > 0 ? `<span class="unread-badge">${unread > 99 ? '99+' : unread}</span>` : ''}
                </div>
              `;
            }).join('')}
          ` : (currentMode === "links" ? `
            <div class="sidebar-category">Link Channels</div>
            ${LINK_CHANNELS.map(ch => {
              const isActive = currentChannel === ch;
              const unread = isActive ? 0 : (UNREAD_COUNTS[ch] || 0);
              return `
                <div class="sidebar-item ${isActive ? 'active' : ''} ${unread > 0 ? 'unread' : ''}" data-link-channel="${ch}">
                  <span class="icon">${ICONS.link}</span>
                  <span>${ch}</span>
                  ${unread > 0 ? `<span class="unread-badge">${unread > 99 ? '99+' : unread}</span>` : ''}
                </div>
              `;
            }).join('')}
          ` : `
            <div class="sidebar-category">Text Channels</div>
            ${channelItemsHtml}
          `)}
          <div class="sidebar-category">Voice Channels</div>
          <div class="sidebar-item" data-voice="General"><span class="icon">${ICONS.speaker}</span> General Voice</div>
          <div class="sidebar-item" data-voice="Gaming"><span class="icon">${ICONS.speaker}</span> Gaming Lounge</div>
        </div>
        <div class="rp-sidebar-card" id="sidebarRpCard">
          <div class="rp-sidebar-title">
            <span>${getUserRichPresence(currentProfile.name).isPlaying ? 'Playing a game' : 'Activity'}</span>
            <span style="display:inline-flex;align-items:center;gap:6px;">
              ${getUserRichPresence(currentProfile.name).isPlaying ? `<button type="button" id="sidebarStopGameBtn" style="background:#383a40;color:#dbdee1;border:none;border-radius:4px;padding:2px 6px;font-size:10px;font-weight:700;cursor:pointer;">Stop</button>` : ''}
              <span class="rp-dot ${getUserRichPresence(currentProfile.name).status === 'idle' ? 'idle' : ''}"></span>
            </span>
          </div>
          <div class="rp-activity-row" ${getUserRichPresence(currentProfile.name).isPlaying ? 'style="cursor:pointer;" title="Return to game"' : ''}>
            ${getUserRichPresence(currentProfile.name).cover ? `<img class="rp-thumb" src="${getUserRichPresence(currentProfile.name).cover}" referrerpolicy="no-referrer" onerror="this.style.display='none'">` : ''}
            <div style="min-width:0;flex:1;">
              <div class="rp-activity-line">${escapeHtml(getUserRichPresence(currentProfile.name).game)}</div>
              <div class="rp-activity-sub" id="sidebarRpTimer">${escapeHtml(getUserRichPresence(currentProfile.name).details)} • ${formatElapsed(getUserRichPresence(currentProfile.name).startedAt)}</div>
            </div>
          </div>
        </div>
        ${voiceBarHtml}
        <div class="user-panel" id="userPanelBtn" title="Edit Profile">
          <div class="user-avatar" id="userAvatar"></div>
          <div class="user-info">
            <div class="user-name">${escapeHtml(currentProfile.name)}</div>
            <div class="user-status">Online</div>
          </div>
          <div class="user-settings-icon">${ICONS.gear}</div>
        </div>
      `;
      updateUserAvatar();

      document.getElementById('userPanelBtn').addEventListener('click', openProfileSettings);

      const stopGameBtn = document.getElementById('sidebarStopGameBtn');
      if (stopGameBtn) {
        stopGameBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          GN_ACTIVE_ZONE = null;
          setUserRichPresence("Chatting", "Online", false, true, { cover: "", zoneId: null, status: "online" });
          if (currentMode === "gaming" && currentChannel === "arcade-hub") {
            renderGamingView();
          }
        });
      }

      const rpCardRow = document.querySelector('#sidebarRpCard .rp-activity-row');
      if (rpCardRow && getUserRichPresence(currentProfile.name).isPlaying) {
        rpCardRow.addEventListener('click', async () => {
          const curRp = getUserRichPresence(currentProfile.name);
          await openGamingServer("arcade-hub");
          if (!GN_ACTIVE_ZONE && curRp.zoneId !== null && curRp.zoneId !== undefined) {
            const targetZone = GN_ZONES.find(z => String(z.id) === String(curRp.zoneId));
            if (targetZone) launchGnZone(targetZone);
          }
        });
      }
      
      if (inVoiceChannel) {
        document.getElementById('muteToggle').addEventListener('click', () => {
          isMuted = !isMuted;
          showToast(isMuted ? 'Muted' : 'Unmuted');
        });
        document.getElementById('deafenToggle').addEventListener('click', () => {
          isDeafened = !isDeafened;
          isMuted = isDeafened;
          showToast(isDeafened ? 'Deafened' : 'Undeafened');
        });
        document.getElementById('disconnectVoiceBtn').addEventListener('click', disconnectVoice);
      }

      sidebar.querySelectorAll('[data-channel]').forEach(el => {
        el.addEventListener('click', () => {
          if (currentChannel === el.dataset.channel) return;
          currentChannel = el.dataset.channel;
          UNREAD_COUNTS[currentChannel] = 0;
          channelNameEl.textContent = currentChannel;
          input.placeholder = `Message #${currentChannel}`;
          updateGlobalBadges();
          renderSidebar();
          checkAnnouncementsInputState();
          syncChattingPresenceIfNotPlaying(true);
          syncAllMessages(true);
        });
      });

      sidebar.querySelectorAll('[data-gaming-channel]').forEach(el => {
        el.addEventListener('click', () => openGamingServer(el.dataset.gamingChannel));
      });
      sidebar.querySelectorAll('[data-link-channel]').forEach(el => {
        el.addEventListener('click', () => openLinksServer(el.dataset.linkChannel));
      });
      sidebar.querySelectorAll('[data-voice]').forEach(el => {
        el.addEventListener('click', () => {
          connectVoiceChannel(el.dataset.voice);
          if (el.dataset.voice === "Gaming") openGamingServer("arcade-hub");
        });
      });

    } else {
      const dmUsers = OTHER_MEMBERS.filter(m => m.name.toLowerCase() !== currentProfile.name.toLowerCase());
      const dmItemsHtml = dmUsers.map(u => {
        const isActive = activeDmUser && activeDmUser.name.toLowerCase() === u.name.toLowerCase();
        const dmId = getDmChannelId(currentProfile.name, u.name);
        const unread = isActive ? 0 : (UNREAD_COUNTS[dmId] || 0);
        
        const profile = getProfileByName(u.name) || u;
        const pfpUrl = profile.pfp;
        const avatarHtml = (pfpUrl && pfpUrl.trim() !== "") 
          ? renderAvatarInnerHtml(pfpUrl, u.name[0], u.color, profile.pfpCrop)
          : escapeHtml(u.name[0]);

        const isOwner = u.activity === "Owner";
        const isAdmin = u.activity === "Admin";
        const roleBadge = isOwner ? '<span class="owner-badge">Owner</span>' : (isAdmin ? '<span class="admin-badge">Admin</span>' : '');
        const customBadge = profile.badge ? `<span class="custom-badge">${escapeHtml(profile.badge)}</span>` : '';

        return `
          <div class="sidebar-item ${isActive ? 'active' : ''} ${unread > 0 ? 'unread' : ''}" data-dm-target="${escapeHtml(u.name)}" data-hover-user="${escapeHtml(u.name)}">
            <div class="dm-avatar" style="background:${u.color}">
              ${avatarHtml}
              <div class="member-status status-${u.status}"></div>
            </div>
            <div class="dm-info">
              <div class="dm-name">${escapeHtml(u.name)} ${roleBadge} ${customBadge}</div>
              ${u.activity ? `<div class="dm-sub">${escapeHtml(u.activity)}</div>` : ''}
            </div>
            ${unread > 0 ? `<span class="unread-badge">${unread > 99 ? '99+' : unread}</span>` : ''}
          </div>
        `;
      }).join('');

      const myGroups = getUserGroupChats();
      const groupItemsHtml = myGroups.map(g => {
        const isGrpActive = currentMode === "group" && activeGroupChat && activeGroupChat.id === g.id;
        const gUnread = isGrpActive ? 0 : (UNREAD_COUNTS[g.id] || 0);
        return `
          <div class="sidebar-item ${isGrpActive ? 'active' : ''} ${gUnread > 0 ? 'unread' : ''}" data-group-id="${escapeHtml(g.id)}">
            <span class="icon">${ICONS.friends}</span>
            <div class="dm-info">
              <div class="dm-name" style="display:flex;align-items:center;gap:6px;"><span style="overflow:hidden;text-overflow:ellipsis;">${escapeHtml(g.name)}</span><span class="new-tag-pill">New</span></div>
              <div class="dm-sub">${(g.members || []).length} members</div>
            </div>
            ${gUnread > 0 ? `<span class="unread-badge">${gUnread > 99 ? '99+' : gUnread}</span>` : ''}
          </div>
        `;
      }).join('');

      sidebar.innerHTML = `
        <div class="sidebar-header">Direct Messages</div>
        <div class="sidebar-section">
          <div class="sidebar-item ${currentMode === 'dm' && !activeDmUser ? 'active' : ''}" id="friendsNavBtn"><span class="icon">${ICONS.friends}</span> Friends</div>
          <div class="sidebar-category"><span style="display:inline-flex;align-items:center;gap:6px;">Group Chats <span class="new-tag-pill">New</span></span> <span id="sidebarCreateGroup" title="New Group Chat">${ICONS.plusSm}</span></div>
          ${groupItemsHtml || '<div style="font-size:12px;color:#80848e;padding:4px 8px;">No group chats yet</div>'}
          <div class="sidebar-category">Direct Messages <span id="sidebarAddUser" title="Add Person">${ICONS.plusSm}</span></div>
          ${dmItemsHtml}
        </div>
        <div class="user-panel" id="userPanelBtn" title="Edit Profile">
          <div class="user-avatar" id="userAvatar"></div>
          <div class="user-info">
            <div class="user-name">${escapeHtml(currentProfile.name)}</div>
            <div class="user-status">Online</div>
          </div>
          <div class="user-settings-icon">${ICONS.gear}</div>
        </div>
      `;
      updateUserAvatar();

      document.getElementById('userPanelBtn').addEventListener('click', openProfileSettings);
      document.getElementById('friendsNavBtn').addEventListener('click', openFriendsHome);
      document.getElementById('sidebarCreateGroup').addEventListener('click', (e) => {
        e.stopPropagation();
        openCreateGroupModal();
      });
      sidebar.querySelectorAll('[data-group-id]').forEach(el => {
        el.addEventListener('click', () => {
          const found = GROUP_CHATS.find(g => g.id === el.dataset.groupId);
          if (found) openGroupChat(found);
        });
      });
      document.getElementById('sidebarAddUser').addEventListener('click', (e) => {
        e.stopPropagation();
        addCustomUser();
      });
      sidebar.querySelectorAll('[data-dm-target]').forEach(el => {
        el.addEventListener('click', () => {
          const userObj = OTHER_MEMBERS.find(m => m.name.toLowerCase() === el.dataset.dmTarget.toLowerCase());
          if (userObj) {
            const profile = getProfileByName(userObj.name) || userObj;
            openDmWith(profile);
          }
        });
        el.addEventListener('mouseenter', (e) => {
          if (hoverTimeout) clearTimeout(hoverTimeout);
          const userObj = OTHER_MEMBERS.find(m => m.name.toLowerCase() === el.dataset.hoverUser.toLowerCase());
          if (userObj) showHoverCard(userObj, el);
        });
        el.addEventListener('mouseleave', hideHoverCardSoon);
      });
    }
  }

  function updateUserAvatar() {
    const avatar = document.getElementById('userAvatar');
    if (!avatar || !currentProfile) return;
    if (currentProfile.pfp && currentProfile.pfp.trim() !== "") {
      avatar.innerHTML = renderAvatarInnerHtml(currentProfile.pfp, currentProfile.name[0], currentProfile.color, currentProfile.pfpCrop);
      avatar.style.background = 'transparent';
    } else {
      avatar.textContent = currentProfile.name[0];
      avatar.style.background = currentProfile.color;
    }
  }

  function renderMembers() {
    if (!currentProfile) return;
    membersList.innerHTML = '';

    const bannerUrl = currentProfile.banner || DEFAULT_BANNER;
    const banner = document.createElement('img');
    banner.src = bannerUrl;
    banner.referrerPolicy = "no-referrer";
    banner.className = 'profile-banner';
    membersList.appendChild(banner);

    const catContainer = document.createElement('div');
    catContainer.className = 'member-category';
    catContainer.style.display = 'flex';
    catContainer.style.justifyContent = 'space-between';
    catContainer.style.alignItems = 'center';
    catContainer.innerHTML = `<span>Online — ${OTHER_MEMBERS.length + 1}</span><span id="panelAddUser" title="Add Person" style="cursor:pointer;display:flex;align-items:center">${ICONS.plusSm}</span>`;
    membersList.appendChild(catContainer);

    document.getElementById('panelAddUser').addEventListener('click', addCustomUser);

    OTHER_MEMBERS.forEach(m => {
      membersList.appendChild(createMember(m));
    });

    membersList.appendChild(createBotMember());

    membersHeader.textContent = `Members — ${OTHER_MEMBERS.length + 1}`;
  }

  function createBotMember() {
    const div = document.createElement('div');
    div.className = 'member';
    div.title = 'AI bot — mention @Rhombus in #bots';
    div.innerHTML = `
      <div class="member-avatar" style="background:${RHOMBUS_PROFILE.color}">
        ${renderAvatarInnerHtml(RHOMBUS_PROFILE.pfp, 'R', RHOMBUS_PROFILE.color, null)}
        <div class="member-status status-online"></div>
      </div>
      <div class="member-info">
        <div class="member-name">Rhombus <span class="custom-badge">BOT</span></div>
        <div class="member-activity">AI bot</div>
        <div class="member-rp-box">Mention @Rhombus in #bots</div>
      </div>
    `;
    div.addEventListener('click', openBotsChannel);
    return div;
  }

  function openBotsChannel() {
    removeGroupHeaderActions();
    clearReplyTarget();
    currentMode = "server";
    activeDmUser = null;
    activeGroupChat = null;
    currentChannel = "bots";
    UNREAD_COUNTS[currentChannel] = 0;
    setServerVisualActive("server");
    membersPanel.style.display = 'flex';
    inputArea.style.display = 'block';
    channelNameEl.textContent = currentChannel;
    headerIcon.innerHTML = ICONS.hash;
    input.placeholder = "Message #bots — mention @Rhombus";
    updateGlobalBadges();
    renderSidebar();
    renderMembers();
    checkAnnouncementsInputState();
    syncChattingPresenceIfNotPlaying(true);
    syncAllMessages(true);
  }

  function createMember(m) {
    const div = document.createElement('div');
    const profile = getProfileByName(m.name) || m;
    
    const hasCustomBannerCard = profile.banner && profile.banner !== DEFAULT_BANNER;
    div.className = `member ${hasCustomBannerCard ? 'custom-styled-card' : ''}`;
    if (hasCustomBannerCard) {
      div.style.backgroundImage = `url('${profile.banner}')`;
    }

    div.dataset.hoverUser = m.name;
    
    const pfpUrl = profile.pfp;
    const avatarContent = (pfpUrl && pfpUrl.trim() !== "") 
      ? renderAvatarInnerHtml(pfpUrl, m.name[0], m.color, profile.pfpCrop)
      : escapeHtml(m.name[0]);

    const isOwner = m.activity === "Owner";
    const isAdmin = m.activity === "Admin";
    const roleBadge = isOwner ? '<span class="owner-badge">Owner</span>' : (isAdmin ? '<span class="admin-badge">Admin</span>' : '');
    const customBadge = profile.badge ? `<span class="custom-badge">${escapeHtml(profile.badge)}</span>` : '';
    const isSelfSpeaking = inVoiceChannel && m.name.toLowerCase() === currentProfile.name.toLowerCase() && !isMuted;

    div.innerHTML = `
      <div class="member-avatar ${isSelfSpeaking ? 'speaking' : ''}" style="background:${m.color}">
        ${avatarContent}
        <div class="member-status status-${m.status}"></div>
      </div>
      <div class="member-info">
        <div class="member-name">${escapeHtml(m.name)} ${roleBadge} ${customBadge}</div>
        ${m.activity ? `<div class="member-activity">${escapeHtml(m.activity)}</div>` : ''}
        <div class="member-rp-box ${getUserRichPresence(m.name).isPlaying ? 'playing' : ''}">${getUserRichPresence(m.name).isPlaying ? 'Playing <strong>' + escapeHtml(getUserRichPresence(m.name).game) + '</strong>' : escapeHtml(getUserRichPresence(m.name).game)}</div>
      </div>
    `;

    div.addEventListener('click', () => {
      const profileObj = getProfileByName(m.name) || m;
      openDmWith(profileObj);
    });

    div.addEventListener('mouseenter', () => {
      if (hoverTimeout) clearTimeout(hoverTimeout);
      showHoverCard(m, div);
    });
    div.addEventListener('mouseleave', hideHoverCardSoon);

    return div;
  }

  function formatTime(isoOrString) {
    try {
      const date = new Date(isoOrString);
      if (isNaN(date.getTime())) return isoOrString;
      return date.toLocaleString("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit", hour12: true });
    } catch {
      return isoOrString;
    }
  }

  function getTime() {
    return new Date().toLocaleString("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit", hour12: true });
  }

  function escapeHtml(t) {
    if (!t) return '';
    const filtered = t;
    const d = document.createElement('div');
    d.textContent = filtered;
    return d.innerHTML;
  }

  function isDirectImageUrl(text) {
    if (typeof text !== "string") return false;
    const trimmed = text.trim();
    if (!trimmed) return false;
    if (trimmed.startsWith("data:image/")) return true;
    if (!/^https?:\/\/\S+$/i.test(trimmed)) return false;
    try {
      const u = new URL(trimmed);
      const pathLower = u.pathname.toLowerCase();
      if (/\.(png|jpe?g|gif|webp|avif|svg|bmp|ico)(\?.*)?$/i.test(pathLower)) return true;
      const host = u.hostname.toLowerCase();
      if (host.includes("tenor.com") || host.includes("giphy.com") || host.includes("catbox.moe") || host.includes("imgur.com") || host.includes("googleusercontent.com") || host.includes("twimg.com") || host.includes("discordapp.net") || host.includes("discordapp.com")) {
        return true;
      }
      if (host.includes("docs.google.com") && (pathLower.includes("/drawings/") || pathLower.includes("/presentation/"))) {
        return true;
      }
      if (u.searchParams.has("format") && /^(png|jpe?g|gif|webp)$/i.test(u.searchParams.get("format"))) {
        return true;
      }
    } catch (e) {}
    return false;
  }

  function isImagePayload(text) {
    return isDirectImageUrl(text);
  }

  function renderMessageBody(text) {
    if (!text) return '';
    const fence = /```([a-zA-Z0-9_+-]*)\n([\s\S]*?)```/g;
    let out = '';
    let last = 0;
    let m;
    while ((m = fence.exec(text)) !== null) {
      out += formatMessageHtmlWithLinks(text.slice(last, m.index));
      const lang = m[1] || 'code';
      const code = m[2].replace(/\n$/, '');
      out += `<div class="code-block"><div class="code-block-head"><span>${escapeHtml(lang)}</span><button type="button" class="code-copy-btn">Copy</button></div><pre><code>${escapeHtml(code)}</code></pre></div>`;
      last = m.index + m[0].length;
    }
    out += formatMessageHtmlWithLinks(text.slice(last));
    return out;
  }

  function formatMessageHtmlWithLinks(rawText) {
    if (!rawText) return '';
    const filtered = rawText;
    const urlRegex = /(https?:\/\/[^\s<>"']+)/gi;
    let lastIndex = 0;
    let out = '';
    let match;
    while ((match = urlRegex.exec(filtered)) !== null) {
      const before = filtered.slice(lastIndex, match.index);
      out += escapeHtml(before);
      const url = match[0];
      const safeHref = url.replace(/"/g, '&quot;');
      out += `<a href="${safeHref}" target="_blank" rel="noopener noreferrer" style="color:#00a8fc;text-decoration:underline;word-break:break-all;">${escapeHtml(url)}</a>`;
      lastIndex = match.index + url.length;
    }
    out += escapeHtml(filtered.slice(lastIndex));
    return out;
  }

  function toggleReaction(msgId, emoji) {
    if (!MESSAGE_REACTIONS[msgId]) MESSAGE_REACTIONS[msgId] = {};
    if (!MESSAGE_REACTIONS[msgId][emoji]) MESSAGE_REACTIONS[msgId][emoji] = [];

    const list = MESSAGE_REACTIONS[msgId][emoji];
    const user = currentProfile.name;
    const idx = list.indexOf(user);

    if (idx !== -1) {
      list.splice(idx, 1);
      if (list.length === 0) delete MESSAGE_REACTIONS[msgId][emoji];
    } else {
      list.push(user);
    }

    syncGlobalStateToCloud();
    syncAllMessages(false);
  }

  function togglePinMessage(msgId, text) {
    if (PINNED_MESSAGES[msgId]) {
      delete PINNED_MESSAGES[msgId];
      showToast('Unpinned message');
    } else {
      PINNED_MESSAGES[msgId] = text;
      showToast('Pinned message!');
    }
    syncGlobalStateToCloud();
    syncAllMessages(false);
  }

  async function deleteMessage(msgId) {
    if (!DELETED_MESSAGES.includes(msgId)) {
      DELETED_MESSAGES.push(msgId);
    }
    syncGlobalStateToCloud();
    showToast('Message deleted');
    syncAllMessages(false);
  }

  let replyingTo = null;

  function setReplyTarget(msgId, username, rawText) {
    const isImg = isDirectImageUrl(rawText);
    const snippet = isImg ? "Sent an image / GIF" : String(rawText || "").replace(/\s+/g, " ").trim().slice(0, 90);
    replyingTo = { msgId, username, snippet };
    const bar = document.getElementById('replyComposerBar');
    const userEl = document.getElementById('replyTargetUser');
    const snipEl = document.getElementById('replyTargetSnippet');
    if (userEl) userEl.textContent = `@${username}`;
    if (snipEl) snipEl.textContent = snippet ? `— ${snippet}` : '';
    if (bar) bar.classList.add('show');
    if (input) input.focus();
  }

  function clearReplyTarget() {
    replyingTo = null;
    const bar = document.getElementById('replyComposerBar');
    if (bar) bar.classList.remove('show');
  }

  const cancelReplyBtnEl = document.getElementById('cancelReplyBtn');
  if (cancelReplyBtnEl) {
    cancelReplyBtnEl.addEventListener('click', clearReplyTarget);
  }

  function jumpToMessage(targetMsgId) {
    if (!targetMsgId) return;
    const targetEl = messagesEl.querySelector(`.message[data-msg-id="${CSS.escape(targetMsgId)}"]`);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      targetEl.classList.add('reply-target-flash');
      setTimeout(() => targetEl.classList.remove('reply-target-flash'), 1200);
    } else {
      showToast('Original message not in current view', true);
    }
  }

  function appendMessage(msgId, username, text, time, isImage = false, autoScroll = true, replyTo = null) {
    if (DELETED_MESSAGES.includes(msgId)) return;

    const profile = getProfileByName(username);
    const color = profile ? profile.color : "#00a8fc";
    const ppf = profile ? profile.pfp : null;

    const div = document.createElement('div');
    div.className = `message${replyTo && replyTo.username ? ' has-reply' : ''}`;
    div.dataset.msgId = msgId;

    const avatarContent = (ppf && ppf.trim() !== "") 
      ? renderAvatarInnerHtml(ppf, username.charAt(0).toUpperCase(), color, profile ? profile.pfpCrop : null)
      : escapeHtml(username.charAt(0).toUpperCase());

    const cleanText = text;
    const treatAsImage = Boolean(isImage || isDirectImageUrl(cleanText));
    const safeUrlAttr = cleanText.replace(/"/g, '&quot;');
    const content = treatAsImage
      ? `<div class="message-image"><img src="${safeUrlAttr}" referrerpolicy="no-referrer" onerror="this.onerror=null;const p=this.parentNode;p.className='message-text';p.innerHTML='<a href=&quot;${safeUrlAttr}&quot; target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot; style=&quot;color:#00a8fc;text-decoration:underline;word-break:break-all;&quot;>${escapeHtml(cleanText)}</a>';"></div>`
      : `<div class="message-text">${renderMessageBody(cleanText)}</div>`;

    let replyRefHtml = '';
    if (replyTo && replyTo.username) {
      const refProfile = getProfileByName(replyTo.username);
      const refColor = refProfile ? refProfile.color : '#b5bac1';
      replyRefHtml = `
        <div class="message-reply-ref" data-jump-id="${escapeHtml(replyTo.msgId || '')}">
          <span class="reply-ref-user" style="color:${refColor}">@${escapeHtml(replyTo.username)}</span>
          <span class="reply-ref-text">${escapeHtml(replyTo.snippet || 'Click to see original message')}</span>
        </div>
      `;
    }

    let reactionsHtml = '';
    const reactions = MESSAGE_REACTIONS[msgId] || {};
    if (Object.keys(reactions).length > 0) {
      reactionsHtml = `<div class="reactions-container">`;
      Object.entries(reactions).forEach(([emoji, users]) => {
        const reactedByMe = users.includes(currentProfile.name);
        const isGifEmoji = emoji.startsWith("http");
        const emojiDisplay = isGifEmoji ? `<img src="${emoji}" referrerpolicy="no-referrer">` : emoji;
        reactionsHtml += `
          <div class="reaction-pill ${reactedByMe ? 'reacted' : ''}" data-msg-id="${msgId}" data-emoji="${emoji}">
            <span>${emojiDisplay}</span>
            <span>${users.length}</span>
          </div>
        `;
      });
      reactionsHtml += `</div>`;
    }

    const isPinned = PINNED_MESSAGES[msgId] ? 'style="background:rgba(88, 101, 242, 0.12);"' : '';
    const userCanMod = canModerate();
    const isOwnMessage = currentProfile && currentProfile.name.toLowerCase() === username.toLowerCase();
    const showDelete = userCanMod || isOwnMessage;

    div.innerHTML = `
      <div class="avatar" style="background:${color}">${avatarContent}</div>
      <div class="message-body" ${isPinned}>
        ${replyRefHtml}
        <div class="message-header">
          <span class="username" style="color:${color}">${escapeHtml(username)}</span>
          <span class="timestamp">${formatTime(time)}</span>
        </div>
        ${content}
        ${reactionsHtml}
      </div>
      <div class="message-actions">
        <button class="action-btn react-trigger" data-msg-id="${msgId}" title="Add Reaction">${ICONS.smile}</button>
        <button class="action-btn reply-trigger" data-msg-id="${msgId}" title="Reply">${ICONS.reply}</button>
        <button class="action-btn pin-trigger" data-msg-id="${msgId}" data-text="${escapeHtml(cleanText)}" title="Pin Message">${ICONS.pin}</button>
        <button class="action-btn copy-trigger" data-msg-id="${msgId}" title="Copy Message">${ICONS.copy}</button>
        ${showDelete ? `<span class="action-divider"></span><button class="action-btn danger delete-trigger" data-msg-id="${msgId}" title="Delete Message">${ICONS.trash}</button>` : ''}
      </div>
    `;

    messagesEl.appendChild(div);

    const jumpEl = div.querySelector('.message-reply-ref');
    if (jumpEl) {
      jumpEl.addEventListener('click', () => jumpToMessage(jumpEl.dataset.jumpId));
    }

    div.querySelector('.react-trigger').addEventListener('click', (e) => {
      e.stopPropagation();
      activeReactionMsgId = msgId;
      const rect = e.currentTarget.getBoundingClientRect();
      emojiPicker.style.top = (rect.bottom + 6) + 'px';
      emojiPicker.style.left = Math.min(window.innerWidth - 240, Math.max(12, rect.left - 160)) + 'px';
      emojiPicker.classList.add('show');
    });

    div.querySelector('.reply-trigger').addEventListener('click', (e) => {
      e.stopPropagation();
      setReplyTarget(msgId, username, cleanText);
    });

    div.querySelector('.pin-trigger').addEventListener('click', (e) => {
      e.stopPropagation();
      togglePinMessage(msgId, cleanText);
    });

    div.querySelector('.copy-trigger').addEventListener('click', (e) => {
      e.stopPropagation();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(cleanText).then(() => showToast('Copied to clipboard')).catch(() => showToast('Copied'));
      } else {
        showToast('Copied');
      }
    });

    div.querySelectorAll('.code-copy-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const codeEl = btn.closest('.code-block').querySelector('code');
        const codeText = codeEl ? codeEl.textContent : '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(codeText).then(() => showToast('Code copied')).catch(() => showToast('Could not copy'));
        } else {
          showToast('Could not copy');
        }
      });
    });

    const deleteBtn = div.querySelector('.delete-trigger');
    if (deleteBtn) {
      deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteMessage(msgId);
      });
    }

    div.querySelectorAll('.reaction-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        toggleReaction(pill.dataset.msgId, pill.dataset.emoji);
      });
    });

    if (autoScroll) {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }
  }

  document.addEventListener('click', () => emojiPicker.classList.remove('show'));
  emojiPicker.querySelectorAll('.emoji-option').forEach(opt => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      if (activeReactionMsgId) {
        toggleReaction(activeReactionMsgId, opt.dataset.emoji);
        emojiPicker.classList.remove('show');
        activeReactionMsgId = null;
      }
    });
  });

  async function sendMessage(text, isImage = false) {
    if (!currentProfile) return;
    if ((currentMode === "dm" && !activeDmUser) || (currentMode === "group" && !activeGroupChat)) return;

    if (isUserBanned(currentProfile.name)) {
      showToast('You are banned from sending messages.', true);
      return;
    }
    const remTimeout = getActiveTimeoutMs(currentProfile.name);
    if (remTimeout > 0) {
      showToast(`You are timed out for ${formatRemainingTime(remTimeout)}.`, true);
      return;
    }
    if (SERVER_SETTINGS.lockdown && !isCurrentUserOwner()) {
      showToast('Server is in Owner Lockdown.', true);
      return;
    }
    if (currentMode === "server" && currentChannel === "announcements" && !canModerate()) {
      showToast('Only admins can post in announcements', true);
      return;
    }

    const cleanText = text;
    const msgId = 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
    const activeReply = replyingTo ? { ...replyingTo } : null;
    clearReplyTarget();

    typingUser.textContent = currentProfile.name;
    typingIndicator.style.display = 'flex';

    try {
      await fbPut(`messages/${currentChannel}/${msgId}`, {
        channel: currentChannel,
        username: currentProfile.name,
        message: cleanText,
        msgId: msgId,
        timestamp: new Date().toISOString(),
        replyTo: activeReply
      });
      const readKey = getUserReadKey(currentChannel);
      LAST_READ_COUNTS[readKey] = (LAST_READ_COUNTS[readKey] || 0) + 1;
      saveStorageLocal();
    } catch (e) {} finally {
      typingIndicator.style.display = 'none';
      appendMessage(msgId, currentProfile.name, cleanText, getTime(), isImage || isDirectImageUrl(cleanText), true, activeReply);
      lastMessageCount += 1;
      window._lastRenderedChatSig = '';
    }

    if (currentMode === "server" && currentChannel === "bots" && /@\s*rhombus\b/i.test(text) && !isImage) {
      if (isCurrentUserOwner()) askRhombus(text);
      else showToast('Only Luke can command Rhombus.', true);
    }
  }

  async function askRhombus(rawText) {
    const question = String(rawText || '').replace(/@\s*rhombus\b/ig, '').trim() || 'Hello Rhombus!';
    if (RHOMBUS_BUSY) {
      showToast('Rhombus is still thinking…');
      return;
    }
    RHOMBUS_BUSY = true;
    typingUser.textContent = 'Rhombus';
    typingIndicator.style.display = 'flex';
    try {
      const res = await fetch(RHOMBUS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ secret: RHOMBUS_SECRET, action: 'chat', message: question })
      });
      const data = await res.json();
      if (!data || !data.ok) throw new Error((data && data.error) || 'Rhombus did not answer.');
      const reply = String(data.reply || '').trim() || '(Rhombus had nothing to say.)';
      const botMsgId = 'bot_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
      await fbPut(`messages/bots/${botMsgId}`, {
        channel: 'bots',
        username: 'Rhombus',
        message: reply,
        msgId: botMsgId,
        timestamp: new Date().toISOString(),
        replyTo: null
      });
      if (currentMode === 'server' && currentChannel === 'bots') syncAllMessages(true);
    } catch (e) {
      showToast('Rhombus could not answer: ' + (e && e.message ? e.message : 'network error'), true);
    } finally {
      RHOMBUS_BUSY = false;
      typingIndicator.style.display = 'none';
    }
  }

  async function syncAllMessages(force = false) {
    if (!currentProfile) return;

    const isViewingChat = currentMode === "server" || currentMode === "links" || (currentMode === "gaming" && currentChannel !== "arcade-hub") || (currentMode === "dm" && activeDmUser) || (currentMode === "group" && activeGroupChat);
    const emptyLabel = currentMode === "group" && activeGroupChat
      ? `Welcome to group chat ${escapeHtml(activeGroupChat.name)} (${(activeGroupChat.members || []).join(', ')})`
      : (currentMode === "dm" && activeDmUser
        ? `This is the beginning of your direct message history with @${escapeHtml(activeDmUser.name)}`
        : `This is the beginning of #${escapeHtml(currentChannel)}`);

    if (force && isViewingChat) {
      messagesEl.innerHTML = `<div class="loading-msg">Loading messages...</div>`;
      lastMessageCount = -1;
    }

    try {
      const [messagesRoot, stateRoot] = await Promise.all([
        fbGet('messages'),
        fbGet('state')
      ]);

      const stateMsgs = flattenFirebaseStateSnapshots(stateRoot);
      const stateUpdated = applyCloudState(stateMsgs);
      if (stateUpdated) {
        renderSidebar();
        renderMembers();
        renderLoginProfiles();
      } else if (OTHER_MEMBERS.length > 0) {
        renderMembers();
        renderSidebar();
      }

      let all = flattenFirebaseMessages(messagesRoot);

      const grouped = {};
      all.forEach(m => {
        const ch = m.channel || "general";
        if (!grouped[ch]) grouped[ch] = [];
        grouped[ch].push(m);
      });

      const relevantChannels = [...ALL_TEXT_CHANNELS];
      OTHER_MEMBERS.forEach(m => {
        if (m.name.toLowerCase() !== currentProfile.name.toLowerCase()) {
          relevantChannels.push(getDmChannelId(currentProfile.name, m.name));
        }
      });
      getUserGroupChats().forEach(g => {
        relevantChannels.push(g.id);
      });

      let badgesChanged = false;
      relevantChannels.forEach(chId => {
        const msgsInCh = grouped[chId] || [];
        const totalInCh = msgsInCh.length;
        const readKey = getUserReadKey(chId);

        if (!INITIAL_SYNC_DONE && LAST_READ_COUNTS[readKey] === undefined) {
          LAST_READ_COUNTS[readKey] = totalInCh;
        }

        const isCurrentlyViewingThis = isViewingChat && currentChannel === chId;
        if (isCurrentlyViewingThis) {
          if (LAST_READ_COUNTS[readKey] !== totalInCh || (UNREAD_COUNTS[chId] || 0) !== 0) {
            LAST_READ_COUNTS[readKey] = totalInCh;
            UNREAD_COUNTS[chId] = 0;
            badgesChanged = true;
          }
        } else {
          const lastRead = LAST_READ_COUNTS[readKey] || 0;
          const unread = Math.max(0, totalInCh - lastRead);
          const prevUnread = UNREAD_COUNTS[chId] || 0;
          if (prevUnread !== unread) {
            UNREAD_COUNTS[chId] = unread;
            badgesChanged = true;

            // Desktop notification for newly arrived messages (background tab only)
            if (INITIAL_SYNC_DONE && unread > prevUnread && msgsInCh.length) {
              const lastMsg = msgsInCh[msgsInCh.length - 1];
              if (lastMsg && lastMsg.username !== (currentProfile && currentProfile.name)) {
                const label = chId.startsWith("dm_") || chId.startsWith("group_")
                  ? (lastMsg.username || "Direct Message")
                  : `#${chId}`;
                if (typeof window._whiffyShowDesktopNotification === "function") {
                  window._whiffyShowDesktopNotification(
                    `${lastMsg.username} — ${label}`,
                    lastMsg.message || "New message"
                  );
                }
              }
            }
          }
        }
      });

      if (!INITIAL_SYNC_DONE) {
        INITIAL_SYNC_DONE = true;
        saveStorageLocal();
      } else if (badgesChanged) {
        saveStorageLocal();
      }

      if (badgesChanged || force) {
        updateGlobalBadges();
        renderSidebar();
        if (currentMode === "dm" && !activeDmUser) renderFriendsView();
      }

      if (isViewingChat) {
        const msgs = grouped[currentChannel] || [];
        const renderSig = JSON.stringify({
          ch: currentChannel,
          len: msgs.length,
          lastId: msgs.length ? (msgs[msgs.length - 1].msgId || msgs.length) : '',
          delLen: DELETED_MESSAGES.length,
          reactKey: Object.keys(MESSAGE_REACTIONS).length,
          pinKey: Object.keys(PINNED_MESSAGES).length
        });
        if (force || renderSig !== window._lastRenderedChatSig) {
          const distanceFromBottom = messagesEl.scrollHeight - messagesEl.scrollTop - messagesEl.clientHeight;
          const wasNearBottom = force || distanceFromBottom < 120;
          const prevScrollTop = messagesEl.scrollTop;

          messagesEl.innerHTML = '';
          if (msgs.length === 0) {
            messagesEl.innerHTML = `<div class="loading-msg">${emptyLabel}</div>`;
          } else {
            msgs.forEach((msg, idx) => {
              const msgId = msg.msgId || `legacy_${currentChannel}_${idx}`;
              appendMessage(msgId, msg.username, msg.message, msg.timestamp || getTime(), isImagePayload(msg.message), false, msg.replyTo || null);
            });
          }
          window._lastRenderedChatSig = renderSig;
          lastMessageCount = msgs.length;

          if (wasNearBottom) {
            messagesEl.scrollTop = messagesEl.scrollHeight;
          } else {
            messagesEl.scrollTop = prevScrollTop;
          }
        }
      }
    } catch (e) {
      if (force && isViewingChat) {
        messagesEl.innerHTML = `<div class="loading-msg">Could not connect to server. Check your internet connection.</div>`;
      }
    }
  }

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && input.value.trim() && currentProfile) {
      const text = input.value.trim();
      input.value = '';
      sendMessage(text, isDirectImageUrl(text));
    }
  });

  async function handlePastedOrDroppedImageFile(file) {
    if (!file || !currentProfile) return;
    showToast('Uploading pasted image...');
    try {
      const url = await uploadImageUniversal(file, false);
      await sendMessage(url, true);
      showToast('Image sent!');
    } catch (err) {
      showToast('Failed to send pasted image', true);
    }
  }

  function extractImageSrcFromHtml(htmlStr) {
    if (!htmlStr) return null;
    try {
      const doc = new DOMParser().parseFromString(htmlStr, 'text/html');
      const img = doc.querySelector('img[src]');
      if (img) {
        const src = img.getAttribute('src') || '';
        if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:image/')) {
          return src;
        }
      }
    } catch (e) {}
    return null;
  }

  input.addEventListener('paste', async (e) => {
    if (!currentProfile) return;
    const clipboardData = e.clipboardData || window.clipboardData;
    if (!clipboardData) return;

    // 1. Check direct binary image items (e.g., Right-click -> Copy Image from Google / browser / screenshot)
    const items = clipboardData.items ? Array.from(clipboardData.items) : [];
    const imageItem = items.find(item => item.kind === 'file' && item.type && item.type.startsWith('image/'));
    if (imageItem) {
      e.preventDefault();
      const file = imageItem.getAsFile();
      if (file) {
        await handlePastedOrDroppedImageFile(file);
        return;
      }
    }

    // 2. Check clipboardData.files fallback
    if (clipboardData.files && clipboardData.files.length > 0) {
      const imgFile = Array.from(clipboardData.files).find(f => f.type && f.type.startsWith('image/'));
      if (imgFile) {
        e.preventDefault();
        await handlePastedOrDroppedImageFile(imgFile);
        return;
      }
    }

    // 3. Check if user copied an image element from a webpage (text/html with <img src="...">) and has no plain text URL
    const plainText = (clipboardData.getData('text/plain') || '').trim();
    const htmlText = clipboardData.getData('text/html') || '';
    const extractedImg = extractImageSrcFromHtml(htmlText);
    if (extractedImg && (!plainText || isDirectImageUrl(plainText))) {
      e.preventDefault();
      await sendMessage(extractedImg, true);
      showToast('Pasted image sent!');
      return;
    }
    // Otherwise let normal link or text paste into the input box so user can press Enter (or edit before sending)!
  });

  // Also allow dragging and dropping an image file or image from another browser tab directly into chat
  const mainChatEl = document.querySelector('.main');
  if (mainChatEl) {
    mainChatEl.addEventListener('dragover', (e) => {
      e.preventDefault();
    });
    mainChatEl.addEventListener('drop', async (e) => {
      if (!currentProfile) return;
      e.preventDefault();
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const imgFile = Array.from(e.dataTransfer.files).find(f => f.type && f.type.startsWith('image/'));
        if (imgFile) {
          await handlePastedOrDroppedImageFile(imgFile);
          return;
        }
      }
      const droppedHtml = e.dataTransfer ? e.dataTransfer.getData('text/html') : '';
      const droppedImgUrl = extractImageSrcFromHtml(droppedHtml);
      if (droppedImgUrl) {
        await sendMessage(droppedImgUrl, true);
        showToast('Dropped image sent!');
        return;
      }
      const droppedUri = e.dataTransfer ? (e.dataTransfer.getData('text/uri-list') || e.dataTransfer.getData('text/plain') || '').trim() : '';
      if (droppedUri && /^https?:\/\//i.test(droppedUri)) {
        await sendMessage(droppedUri, isDirectImageUrl(droppedUri));
      }
    });
  }

  plusBtn.addEventListener('click', e => {
    e.stopPropagation();
    plusMenu.classList.toggle('show');
  });
  document.addEventListener('click', () => plusMenu.classList.remove('show'));

  document.getElementById('uploadImageBtn').addEventListener('click', () => {
    plusMenu.classList.remove('show');
    fileInput.click();
  });

  document.getElementById('insertSlidesImageBtn').addEventListener('click', () => {
    plusMenu.classList.remove('show');
    const url = prompt("Paste your Google Slides GIF or image URL:");
    if (url && url.trim()) sendMessage(url.trim(), true);
  });

  fileInput.addEventListener('change', async () => {
    const file = fileInput.files[0];
    if (!file) return;
    showToast('Uploading image/GIF...');
    try {
      const url = await uploadImageUniversal(file, false);
      sendMessage(url, true);
      showToast('Sent successfully!');
    } catch (e) {
      showToast('Upload failed', true);
    }
    fileInput.value = "";
  });

  fullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => showToast('Fullscreen not allowed', true));
      fullscreenBtn.innerHTML = `${ICONS.fullscreenExit}<span>Exit Fullscreen</span>`;
    } else {
      document.exitFullscreen();
      fullscreenBtn.innerHTML = `${ICONS.fullscreenEnter}<span>Fullscreen</span>`;
    }
  });

  function showToast(text, isError = false) {
    toast.textContent = text;
    toast.className = 'toast show' + (isError ? ' error' : '');
    setTimeout(() => toast.classList.remove('show'), 2500);
  }

  const gamingBtnEl = document.getElementById('gamingServerBtn');
  if (gamingBtnEl) {
    gamingBtnEl.addEventListener('click', () => openGamingServer("arcade-hub"));
  }

  const linksBtnEl = document.getElementById('linksServerBtn');
  if (linksBtnEl) {
    linksBtnEl.addEventListener('click', () => openLinksServer("web-links"));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && replyingTo) {
      clearReplyTarget();
    }
  });


  setInterval(() => {
    if (!currentProfile) return;
    const rp = getUserRichPresence(currentProfile.name);
    const timerEl = document.getElementById('sidebarRpTimer');
    if (timerEl) {
      timerEl.textContent = `${rp.details} • ${formatElapsed(rp.startedAt)}`;
    }
    if (membersList && membersList.children.length > 0) {
      membersList.querySelectorAll('.member').forEach(row => {
        const uname = row.dataset.hoverUser;
        if (!uname) return;
        const mRp = getUserRichPresence(uname);
        const rpBox = row.querySelector('.member-rp-box');
        if (rpBox) {
          const nextClass = `member-rp-box ${mRp.isPlaying ? 'playing' : ''}`;
          if (rpBox.className !== nextClass) rpBox.className = nextClass;
          const nextText = `${mRp.isPlaying ? 'Playing ' + mRp.game + ' • ' + formatElapsed(mRp.startedAt) : mRp.game}`;
          if (rpBox.textContent !== nextText) rpBox.textContent = nextText;
        }
      });
    }
    if ((Date.now() - LAST_USER_ACTIVITY_TS) > 180000 && rp.status !== 'idle' && !rp.isPlaying && !GN_ACTIVE_ZONE) {
      setUserRichPresence("Away", "Idle for 3m+", false, true, { status: "idle", cover: "", zoneId: null });
    }
  }, 1000);

  document.getElementById('closeOwnerConsoleBtn').addEventListener('click', () => {
    document.getElementById('ownerConsoleModal').classList.add('hidden');
  });
  document.getElementById('ownerToggleLockdownBtn').addEventListener('click', async () => {
    await ownerToggleLockdown();
    openOwnerConsoleModal();
  });
  document.getElementById('ownerClearCurrentChannelBtn').addEventListener('click', async () => {
    await ownerClearChannel(currentChannel);
    document.getElementById('ownerConsoleModal').classList.add('hidden');
  });

  // New Owner Console buttons
  document.getElementById('ownerAnnounceBtn')?.addEventListener('click', () => {
    ownerSendAnnouncement();
  });
  document.getElementById('ownerRefreshStateBtn')?.addEventListener('click', async () => {
    await syncAllMessages(true);
    showToast('State refreshed');
  });
  document.getElementById('ownerTestNotifBtn')?.addEventListener('click', () => {
    if (!("Notification" in window)) return showToast('Notifications not supported', true);
    if (Notification.permission !== "granted") {
      requestNotificationPermission();
    } else {
      try {
        new Notification("Whiffy Test", {
          body: "Notifications are working on PracticeBoard!",
          icon: "https://media.tenor.com/9aOx9lve2t8AAAAi/emoji-shrug.gif"
        });
      } catch (e) {
        showToast('Could not show test notification', true);
      }
    }
  });
  document.getElementById('ownerResetAccountsBtn')?.addEventListener('click', async () => {
    await ownerResetAllAccountsKeepLuke();
  });

  /* =========================================================
     BROWSER NOTIFICATIONS (PracticeBoard compatible)
     ========================================================= */
  function requestNotificationPermission() {
    if (!("Notification" in window)) return;
    if (Notification.permission === "default") {
      Notification.requestPermission().then(p => {
        if (p === "granted") showToast("Desktop notifications enabled");
      });
    }
  }

  function showDesktopNotification(title, body, onClick = null) {
    if (!("Notification" in window)) return;
    if (Notification.permission !== "granted") return;
    if (document.hasFocus()) return; // only when tab is in the background

    try {
      const n = new Notification(title, {
        body: String(body || "").slice(0, 140),
        icon: "https://media.tenor.com/9aOx9lve2t8AAAAi/emoji-shrug.gif",
        badge: "https://media.tenor.com/9aOx9lve2t8AAAAi/emoji-shrug.gif",
        silent: false
      });
      n.onclick = () => {
        window.focus();
        if (typeof onClick === "function") onClick();
        n.close();
      };
      setTimeout(() => n.close(), 7000);
    } catch (e) {}
  }

  function initNotifications() {
    requestNotificationPermission();
  }

  // Expose for message sync to call
  window._whiffyShowDesktopNotification = showDesktopNotification;

  setInterval(() => {
    if (currentProfile) syncAllMessages(false);
  }, 3000);
