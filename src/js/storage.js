// Utils
function updateSwitchState(switchElement, state) {
	const switchThumb = switchElement.querySelector(".switch-thumb");
	switchThumb.setAttribute("data-state", state ? "checked" : "unchecked");
	switchElement.setAttribute("data-state", state ? "checked" : "unchecked");
	switchElement.setAttribute("aria-checked", state ? "true" : "false");
}

// Storage
const urlInput = document.getElementById("url");
const urlSaveButton = document.getElementById("url-save");
const autofocusSwitch = document.getElementById("autofocus");

function loadStorage() {
	chrome.storage.sync.get(["url", "autofocus"], (items) => {
		urlInput.value = items.url || "";

		const autofocus = items.autofocus ?? false;
		updateSwitchState(autofocusSwitch, autofocus);
	});
}

function saveUrl() {
	try {
		url = urlInput.value;
		new URL(url);

		urlInput.setAttribute("aria-invalid", "false");
		chrome.storage.sync.set({ url }, () => {
			urlInput.blur();
			urlSaveButton.blur();
		});
	} catch (e) {
		urlInput.setAttribute("aria-invalid", "true");
		urlInput.focus();
	}
}

// Listeners
urlInput.addEventListener("keydown", (e) => {
	if (urlInput.ariaInvalid === "true") {
		urlInput.setAttribute("aria-invalid", "false");
	}
	if (!e.repeat && e.code === "Enter") saveUrl();
});

urlSaveButton.onclick = saveUrl;

autofocusSwitch.onclick = () => {
	const prev = autofocusSwitch.ariaChecked === "true";
	const next = !prev;

	updateSwitchState(autofocusSwitch, next);

	chrome.storage.sync.set({ autofocus: next });
};

// Main
loadStorage();