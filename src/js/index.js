chrome.storage.sync.get(["url", "autofocus"], (items) => {
	if (items.url) {
		window.location.replace(items.url);
		if (items.autofocus) window.history.pushState("", "", "");
	} else {
		window.location.replace(chrome.runtime.getURL("welcome.html"));
	}
});