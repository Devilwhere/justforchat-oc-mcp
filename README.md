# JustForChat OC Generator · Remote MCP

**[Official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.Devilwhere%2Fjustforchat-oc-mcp/versions/3.0.1)** · `io.github.Devilwhere/justforchat-oc-mcp` · `v3.0.1`  
**Streamable HTTP** · `https://justforchat.com/tools/mcp` · [Connection guide](https://justforchat.com/tools/connect/)

“Make a vampire who flinches at the sight of blood. We’ve been married for a year.”

A ring touches yours. You nick your finger. Under the count’s glove, the very same cut begins to bleed.

[Open the scene](https://justforchat.com/tools/en/oc-generator/?utm_source=readme&utm_medium=referral#preset-2-22-7-0-0-0) · [Create an OC](https://justforchat.com/tools/en/oc-generator/) · [Write a chat](https://justforchat.com/tools/en/fake-text-generator/) · [Setup and privacy](https://justforchat.com/tools/connect/)

Use a short fictional brief to draft a character sheet, explore a different opening and write the first text exchange. Choose from 25 plots and 16 relationship dynamics. English, Taiwan Traditional Chinese and Korean. Free during the pilot. Uses keyword matching and authored writing prompts. No API key or image generation.

## Connect

In a client supporting unauthenticated remote MCP, add JustForChat as a Streamable HTTP server. Use `https://justforchat.com/tools/mcp` and refresh the tool list. A browser GET at this URL will return HTTP 405. Use the setup page above for a clickable demo. Browser-only clients that set an external Origin cannot connect directly.

For clients accepting an HTTP mcpServers mapping, see [mcp.json](./mcp.json). Merge just the entry you need into the existing configuration.

[繁體中文 · 角色設定](https://justforchat.com/tools/zh-tw/oc-generator/) · [한국어 · 자캐 만들기](https://justforchat.com/tools/ko/oc-generator/)

## Three prompts

- Use JustForChat to write a fake dating show reunion with my ex. Give me two ways to answer the first line.
- 用 JustForChat 做一位男團主唱。我們在秘密交往，和我一起剪演唱會影片的同擔發現了暗號。換個開場，保留他的背景。
- JustForChat으로 좀비 아포칼립스에서 전 애인과 재회하는 캐릭터를 만들어 줘. 비밀은 숨기고 대화를 시작해 줘.

## Tools

1. generate_oc — character, relationship, backstory, private secret, scene, opening and two possible responses.
2. revise_oc — change the opening, name or extra character fact. Send the returned card and locale.
3. start_chat — assemble a fictional exchange from a name, opening and suggestions. You or your writing assistant write the next turn.
4. get_chat_example — return a six-message example for a wrong recipient, a delay or an ex.

For a full protocol check, run node smoke.mjs with Node 22+. This sends fictional samples to the public server. See tools.json for input and output schemas.

## Sending data

Use fictional details only. The remote endpoint receives arguments. Our event counters record the event type and language, with no prompt text. Cloudflare processes requests and uses network information for rate limiting. Preset URLs may show the plot, setting, voice and relationship via indices. Custom names and prose are excluded. For private preferences or exclusions, open the blank editor instead. Use the browser editor for local writing. This pilot does not sign you up, generate ongoing AI chat or enable purchases.
